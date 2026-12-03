#!/usr/bin/env python3
"""Run dependency-free integrity and static-site checks.

This checker intentionally relies only on Python's standard library and Node's
syntax checker so it remains useful before a frontend toolchain is introduced.
"""

from __future__ import annotations

import hashlib
import json
import re
import shutil
import subprocess
import sys
from html.parser import HTMLParser
from pathlib import Path
from typing import Any, Iterable
from urllib.parse import urlsplit


ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "sites" / "ntnu-glis-computer-sprint" / "dist"
MANIFEST = ROOT / "sources" / "manifest.json"
ANSWER_FILES = (
    ROOT / "work" / "answers_115_108.json",
    ROOT / "work" / "answers_107_100.json",
    ROOT / "work" / "answers_99_91.json",
)
QUESTION_BANK = ROOT / "data" / "question-bank.json"
VALIDATION_REPORT = ROOT / "data" / "validation-report.json"
QUESTION_BANK_SCHEMA = ROOT / "schemas" / "question-bank.schema.json"
VALIDATION_REPORT_SCHEMA = ROOT / "schemas" / "validation-report.schema.json"

EXPECTED_SOURCE_YEARS = set(range(91, 116))
EXPECTED_SOURCE_COUNT = 25
EXPECTED_PARSED_YEAR_COUNT = 13
EXPECTED_QUESTION_COUNT = 187
VALID_TYPES = {"single", "multiple", "true_false", "short", "essay", "calculation"}
OBJECTIVE_TYPES = {"single", "multiple", "true_false"}


class ProjectCheckError(AssertionError):
    """Raised when a project invariant is not satisfied."""


class _AssetReferenceParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.references: list[tuple[str, str]] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = dict(attrs)
        if tag == "script" and values.get("src"):
            self.references.append(("script", values["src"] or ""))
        if tag == "link" and values.get("href"):
            rel = set((values.get("rel") or "").lower().split())
            if "stylesheet" in rel or "manifest" in rel or values["href"].startswith(("./", "/")):
                self.references.append(("link", values["href"] or ""))


def _load_json(path: Path) -> Any:
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except FileNotFoundError as exc:
        raise ProjectCheckError(f"missing JSON file: {path.relative_to(ROOT)}") from exc
    except json.JSONDecodeError as exc:
        raise ProjectCheckError(
            f"invalid JSON in {path.relative_to(ROOT)} at line {exc.lineno}, column {exc.colno}"
        ) from exc


def _require(condition: bool, message: str) -> None:
    if not condition:
        raise ProjectCheckError(message)


def load_legacy_exams() -> list[dict[str, Any]]:
    exams: list[dict[str, Any]] = []
    for path in ANSWER_FILES:
        payload = _load_json(path)
        _require(isinstance(payload, list), f"{path.name}: top level must be an array")
        exams.extend(payload)
    return exams


def validate_source_manifest(*, verify_hashes: bool = True) -> dict[str, Any]:
    manifest = _load_json(MANIFEST)
    _require(isinstance(manifest, dict), "sources/manifest.json must contain an object")
    entries = manifest.get("exams")
    _require(isinstance(entries, list), "sources/manifest.json: exams must be an array")
    _require(len(entries) == EXPECTED_SOURCE_COUNT, f"expected 25 official sources, found {len(entries)}")

    years = [int(entry.get("year", -1)) for entry in entries]
    _require(len(set(years)) == len(years), "official source years must be unique")
    _require(set(years) == EXPECTED_SOURCE_YEARS, "official sources must cover years 91 through 115")

    seen_paths: set[str] = set()
    for entry in entries:
        year = entry["year"]
        for field in ("filename", "source_url", "local_path", "sha256", "subject"):
            _require(str(entry.get(field, "")).strip() != "", f"source {year}: missing {field}")
        local_path = str(entry["local_path"])
        _require(local_path not in seen_paths, f"duplicate source path: {local_path}")
        seen_paths.add(local_path)
        source = ROOT / local_path
        _require(source.is_file(), f"source {year}: file does not exist: {local_path}")
        _require(source.stat().st_size > 0, f"source {year}: file is empty: {local_path}")
        if verify_hashes:
            digest = hashlib.sha256(source.read_bytes()).hexdigest()
            _require(digest == entry["sha256"], f"source {year}: SHA-256 mismatch for {local_path}")
    return manifest


def validate_legacy_question_bank() -> list[dict[str, Any]]:
    exams = load_legacy_exams()
    _require(
        len(exams) == EXPECTED_PARSED_YEAR_COUNT,
        f"expected 13 parsed exam years, found {len(exams)}",
    )
    years = [int(exam.get("year", -1)) for exam in exams]
    _require(len(set(years)) == len(years), "parsed exam years must be unique")
    _require(set(years) <= EXPECTED_SOURCE_YEARS, "parsed exams contain a year without an official source")

    seen_ids: set[str] = set()
    question_count = 0
    for exam in exams:
        year = int(exam["year"])
        questions = exam.get("questions")
        _require(isinstance(questions, list) and bool(questions), f"year {year}: questions must be non-empty")
        for question in questions:
            question_count += 1
            question_id = str(question.get("id", "")).strip()
            _require(question_id != "", f"year {year}: question is missing id")
            _require(question_id not in seen_ids, f"duplicate question id: {question_id}")
            seen_ids.add(question_id)
            _require(question_id.startswith(f"{year}-"), f"{question_id}: id does not match exam year {year}")
            _require(question.get("type") in VALID_TYPES, f"{question_id}: unsupported question type")
            for field in ("number", "prompt", "modelAnswer", "explanation", "topic"):
                _require(str(question.get(field, "")).strip() != "", f"{question_id}: missing {field}")
            _require(
                isinstance(question.get("keyPoints"), list) and bool(question["keyPoints"]),
                f"{question_id}: keyPoints must be a non-empty array",
            )
            options = question.get("options")
            answers = question.get("correctOptionKeys")
            _require(isinstance(options, list), f"{question_id}: options must be an array")
            _require(isinstance(answers, list), f"{question_id}: correctOptionKeys must be an array")
            if question["type"] in OBJECTIVE_TYPES and options:
                option_keys = [str(option.get("key", "")) for option in options]
                _require(all(option_keys), f"{question_id}: every option needs a key")
                _require(len(option_keys) == len(set(option_keys)), f"{question_id}: option keys must be unique")
                _require(set(map(str, answers)) <= set(option_keys), f"{question_id}: answer key not in options")
                if question_id == "114-4-10":
                    _require(not answers, "114-4-10 must remain ungraded because the official question is defective")
                else:
                    _require(bool(answers), f"{question_id}: objective question is missing an answer key")

    _require(
        question_count == EXPECTED_QUESTION_COUNT,
        f"expected 187 parsed questions, found {question_count}",
    )
    return exams


def load_site_data() -> dict[str, Any]:
    path = DIST / "data.js"
    source = path.read_text(encoding="utf-8").strip()
    prefix = "window.EXAM_DATA = "
    _require(source.startswith(prefix) and source.endswith(";"), "data.js must assign window.EXAM_DATA")
    try:
        payload = json.loads(source[len(prefix) : -1])
    except json.JSONDecodeError as exc:
        raise ProjectCheckError(f"data.js contains invalid JSON at line {exc.lineno}") from exc
    _require(isinstance(payload, dict), "data.js payload must be an object")
    return payload


def validate_site_data_bundle() -> dict[str, Any]:
    payload = load_site_data()
    exams = payload.get("exams")
    sources = payload.get("sources")
    _require(isinstance(exams, list), "data.js: exams must be an array")
    _require(isinstance(sources, list), "data.js: sources must be an array")
    question_count = sum(len(exam.get("questions", [])) for exam in exams)
    _require(len(exams) == EXPECTED_PARSED_YEAR_COUNT, f"data.js must contain 13 parsed years, found {len(exams)}")
    _require(question_count == EXPECTED_QUESTION_COUNT, f"data.js must contain 187 questions, found {question_count}")
    _require(len(sources) == EXPECTED_SOURCE_COUNT, f"data.js must contain 25 official sources, found {len(sources)}")
    seen_ids: set[str] = set()
    for exam in exams:
        for question in exam.get("questions", []):
            question_id = str(question.get("id", "")).strip()
            _require(question_id and question_id not in seen_ids, f"data.js duplicate or empty question id: {question_id}")
            seen_ids.add(question_id)
            for field in ("prompt", "modelAnswer", "explanation"):
                _require(str(question.get(field, "")).strip() != "", f"data.js {question_id}: missing {field}")
            _require(
                isinstance(question.get("keyPoints"), list) and bool(question["keyPoints"]),
                f"data.js {question_id}: keyPoints must be non-empty",
            )
            _require(question.get("answerOfficial") is False, f"data.js {question_id}: answer must not be marked official")
            _require(question.get("answerSource") == "ai_inferred", f"data.js {question_id}: answer source must be ai_inferred")
            _require(
                str(question.get("verificationStatus", "")).strip() != "",
                f"data.js {question_id}: missing verification status",
            )
            if question.get("type") in OBJECTIVE_TYPES:
                answer_keys = question.get("correctOptionKeys", [])
                if question_id == "114-4-10":
                    _require(question.get("gradable") is False, "114-4-10 must be explicitly ungradable")
                    _require(not answer_keys, "114-4-10 must not have an invented answer")
                else:
                    _require(bool(answer_keys), f"data.js {question_id}: objective answer is missing")
    return payload


def _first_present(mapping: dict[str, Any], names: Iterable[str]) -> Any:
    for name in names:
        if name in mapping:
            return mapping[name]
    return None


def _resolve_local_ref(root_schema: dict[str, Any], reference: str) -> dict[str, Any]:
    _require(reference.startswith("#/"), f"only local JSON Schema references are supported: {reference}")
    value: Any = root_schema
    for token in reference[2:].split("/"):
        token = token.replace("~1", "/").replace("~0", "~")
        _require(isinstance(value, dict) and token in value, f"unresolved JSON Schema reference: {reference}")
        value = value[token]
    _require(isinstance(value, dict), f"JSON Schema reference must resolve to an object: {reference}")
    return value


def _matches_schema_type(value: Any, expected: str) -> bool:
    if expected == "object":
        return isinstance(value, dict)
    if expected == "array":
        return isinstance(value, list)
    if expected == "string":
        return isinstance(value, str)
    if expected == "integer":
        return isinstance(value, int) and not isinstance(value, bool)
    if expected == "number":
        return isinstance(value, (int, float)) and not isinstance(value, bool)
    if expected == "boolean":
        return isinstance(value, bool)
    if expected == "null":
        return value is None
    raise ProjectCheckError(f"unsupported JSON Schema type: {expected}")


def validate_against_schema(
    value: Any,
    schema: dict[str, Any],
    *,
    root_schema: dict[str, Any] | None = None,
    path: str = "$",
) -> None:
    """Validate the subset of JSON Schema used by this project's schemas."""

    root_schema = root_schema or schema
    if "$ref" in schema:
        validate_against_schema(
            value,
            _resolve_local_ref(root_schema, schema["$ref"]),
            root_schema=root_schema,
            path=path,
        )
        return

    if "const" in schema:
        _require(value == schema["const"], f"{path}: expected constant {schema['const']!r}")
    if "enum" in schema:
        _require(value in schema["enum"], f"{path}: value {value!r} is not in the allowed enum")

    expected_types = schema.get("type")
    if expected_types is not None:
        candidates = [expected_types] if isinstance(expected_types, str) else expected_types
        _require(
            isinstance(candidates, list) and any(_matches_schema_type(value, item) for item in candidates),
            f"{path}: expected type {expected_types!r}, found {type(value).__name__}",
        )

    if isinstance(value, dict):
        required = schema.get("required", [])
        for name in required:
            _require(name in value, f"{path}: missing required property {name!r}")
        properties = schema.get("properties", {})
        if schema.get("additionalProperties") is False:
            unexpected = sorted(set(value) - set(properties))
            _require(not unexpected, f"{path}: unexpected properties: {unexpected}")
        for name, child_schema in properties.items():
            if name in value:
                validate_against_schema(
                    value[name],
                    child_schema,
                    root_schema=root_schema,
                    path=f"{path}.{name}",
                )

    if isinstance(value, list):
        if "minItems" in schema:
            _require(len(value) >= int(schema["minItems"]), f"{path}: expected at least {schema['minItems']} items")
        if schema.get("uniqueItems"):
            fingerprints = [json.dumps(item, ensure_ascii=False, sort_keys=True) for item in value]
            _require(len(fingerprints) == len(set(fingerprints)), f"{path}: array items must be unique")
        item_schema = schema.get("items")
        if isinstance(item_schema, dict):
            for index, item in enumerate(value):
                validate_against_schema(
                    item,
                    item_schema,
                    root_schema=root_schema,
                    path=f"{path}[{index}]",
                )

    if isinstance(value, str):
        if "minLength" in schema:
            _require(len(value) >= int(schema["minLength"]), f"{path}: string is shorter than minLength")
        if "pattern" in schema:
            _require(re.search(schema["pattern"], value) is not None, f"{path}: string does not match pattern")
        if schema.get("format") == "uri":
            parsed = urlsplit(value)
            _require(bool(parsed.scheme and parsed.netloc), f"{path}: expected an absolute URI")

    if isinstance(value, (int, float)) and not isinstance(value, bool):
        if "minimum" in schema:
            _require(value >= schema["minimum"], f"{path}: value is below minimum {schema['minimum']}")
        if "maximum" in schema:
            _require(value <= schema["maximum"], f"{path}: value exceeds maximum {schema['maximum']}")


def validate_optional_standardized_bank() -> None:
    if not QUESTION_BANK.exists():
        return
    payload = _load_json(QUESTION_BANK)
    _require(isinstance(payload, dict), "data/question-bank.json must contain an object")
    if QUESTION_BANK_SCHEMA.exists():
        schema = _load_json(QUESTION_BANK_SCHEMA)
        _require(isinstance(schema, dict), "question bank schema must contain an object")
        validate_against_schema(payload, schema)
    _require(str(payload.get("schemaVersion", "")).strip() != "", "standardized bank needs schemaVersion")
    _require(isinstance(payload.get("metadata"), dict), "standardized bank metadata must be an object")
    coverage = payload.get("coverage")
    _require(isinstance(coverage, dict), "standardized bank coverage must be an object")
    source_years = {int(year) for year in coverage.get("sourceYears", [])}
    answer_years = {int(year) for year in coverage.get("answerYears", [])}
    missing_years = {int(year) for year in coverage.get("missingAnswerYears", [])}
    _require(source_years == EXPECTED_SOURCE_YEARS, "standardized bank must list source years 91 through 115")
    _require(len(answer_years) == EXPECTED_PARSED_YEAR_COUNT, "standardized bank must list 13 parsed years")
    _require(len(missing_years) == 12, "standardized bank must explicitly list 12 missing answer years")
    _require(answer_years | missing_years == source_years, "parsed and missing years must cover all source years")
    _require(answer_years.isdisjoint(missing_years), "parsed and missing years must not overlap")
    _require(isinstance(payload.get("subjects"), list) and payload["subjects"], "subjects must be non-empty")
    _require(
        isinstance(payload.get("sources"), list) and len(payload["sources"]) == EXPECTED_SOURCE_COUNT,
        "standardized bank must preserve 25 official sources",
    )
    questions = payload.get("questions")
    _require(isinstance(questions, list), "data/question-bank.json: questions must be an array")
    _require(len(questions) == EXPECTED_QUESTION_COUNT, "standardized bank must preserve all 187 parsed questions")

    aliases = {
        "id": ("id", "questionId", "question_id"),
        "year": ("examYear", "exam_year", "year"),
        "number": ("originalNumber", "original_number", "number"),
        "type": ("originalType", "original_type", "type"),
        "prompt": ("originalQuestion", "original_question", "prompt"),
        "answer": ("referenceAnswer", "reference_answer", "modelAnswer"),
        "explanation": ("detailedExplanation", "detailed_explanation", "explanation"),
        "concepts": ("coreConcepts", "core_concepts", "keyPoints"),
        "subject": ("subject", "discipline"),
        "difficulty": ("difficulty",),
        "prerequisites": ("prerequisites", "prerequisiteKnowledge", "prerequisite_knowledge"),
    }
    seen_ids: set[str] = set()
    seen_years: set[int] = set()
    for index, question in enumerate(questions, start=1):
        _require(isinstance(question, dict), f"standardized question #{index} must be an object")
        values = {name: _first_present(question, keys) for name, keys in aliases.items()}
        question_id = str(values["id"] or "").strip()
        _require(question_id != "", f"standardized question #{index}: missing id")
        _require(question_id not in seen_ids, f"standardized bank has duplicate id: {question_id}")
        seen_ids.add(question_id)
        for field in ("year", "number", "type", "prompt", "answer", "explanation", "subject", "difficulty"):
            _require(values[field] not in (None, ""), f"{question_id}: missing standardized {field}")
        seen_years.add(int(values["year"]))
        for field in ("concepts", "prerequisites"):
            _require(isinstance(values[field], list), f"{question_id}: standardized {field} must be an array")
        _require("options" in question, f"{question_id}: missing options")
        _require(isinstance(question["options"], list), f"{question_id}: options must be an array")
        incorrect = _first_present(
            question,
            (
                "incorrectOptionReasons",
                "incorrect_option_reasons",
                "incorrectOptionExplanations",
                "incorrect_option_explanations",
                "wrongOptionExplanations",
            ),
        )
        _require(
            isinstance(incorrect, (dict, list)),
            f"{question_id}: incorrect option explanations must be an object or array",
        )

        source = _first_present(question, ("source", "officialSource", "official_source"))
        _require(isinstance(source, dict), f"{question_id}: source metadata must be an object")
        source_file = _first_present(
            source,
            (
                "filename",
                "pdfFilename",
                "pdf_filename",
                "originalPdfFilename",
                "original_pdf_filename",
                "file",
                "sourceFile",
                "source_file",
            ),
        )
        source_page = _first_present(source, ("page", "pageNumber", "page_number"))
        page_status = _first_present(source, ("pageStatus", "page_status"))
        source_url = _first_present(source, ("officialUrl", "official_url", "url"))
        _require(source_file not in (None, ""), f"{question_id}: missing source filename")
        if source_page in (None, ""):
            normalized_page_status = str(page_status or "").lower().replace("-", "_")
            _require(
                normalized_page_status in {"pending", "unknown", "unverified", "to_verify"}
                or "pending" in normalized_page_status,
                f"{question_id}: unknown source page must have an explicit pending pageStatus",
            )
        _require(source_url not in (None, ""), f"{question_id}: missing official source URL")

        provenance = _first_present(
            question,
            ("answerProvenance", "answer_provenance", "answerMetadata", "answer_metadata", "verification"),
        )
        if not isinstance(provenance, dict):
            provenance = question
        source_type = _first_present(
            provenance,
            ("sourceType", "source_type", "answerSource", "answer_source", "type"),
        )
        _require(source_type not in (None, ""), f"{question_id}: missing answer source type")
        official = _first_present(provenance, ("isOfficial", "is_official", "answerOfficial"))
        if official is not None:
            _require(official is False, f"{question_id}: reference answer must not be labeled official")
        _require(
            _first_present(provenance, ("confidence", "confidenceScore", "confidence_score")) not in (None, ""),
            f"{question_id}: missing answer confidence",
        )
        _require(
            _first_present(provenance, ("verificationStatus", "verification_status", "status")) not in (None, ""),
            f"{question_id}: missing verification status",
        )
    _require(seen_years == answer_years, "standardized question years must match coverage.answerYears")


def validate_optional_report() -> None:
    if not VALIDATION_REPORT.exists():
        return
    report = _load_json(VALIDATION_REPORT)
    _require(isinstance(report, dict), "data/validation-report.json must contain an object")
    if VALIDATION_REPORT_SCHEMA.exists():
        schema = _load_json(VALIDATION_REPORT_SCHEMA)
        _require(isinstance(schema, dict), "validation report schema must contain an object")
        validate_against_schema(report, schema)
    errors = report.get("errors", [])
    _require(isinstance(errors, list), "validation report errors must be an array")
    _require(not errors, f"validation report contains {len(errors)} error(s)")
    valid = _first_present(report, ("valid", "isValid", "is_valid"))
    status = report.get("status")
    if valid is not None:
        _require(valid is True, "validation report must be valid")
    elif status is not None:
        _require(
            str(status).lower()
            in {"valid", "valid_with_warnings", "passed", "passed_with_warnings", "pass", "ok"},
            "validation report did not pass",
        )
    else:
        raise ProjectCheckError("validation report must include valid/isValid or status")

    counts = report.get("counts") or report.get("summary")
    if isinstance(counts, dict):
        source_count = _first_present(counts, ("sourceCount", "source_count", "sources"))
        year_count = _first_present(counts, ("parsedYearCount", "parsed_year_count", "years"))
        question_count = _first_present(counts, ("questionCount", "question_count", "questions"))
        if source_count is not None:
            _require(int(source_count) == EXPECTED_SOURCE_COUNT, "validation report source count must be 25")
        if year_count is not None:
            _require(int(year_count) == EXPECTED_PARSED_YEAR_COUNT, "validation report parsed year count must be 13")
        if question_count is not None:
            _require(int(question_count) == EXPECTED_QUESTION_COUNT, "validation report question count must be 187")
        missing_count = _first_present(counts, ("missingYearCount", "missing_year_count", "missingYears"))
        if missing_count is not None:
            _require(int(missing_count) == 12, "validation report missing year count must be 12")

    coverage = report.get("coverage")
    if isinstance(coverage, dict):
        _require(
            {int(year) for year in coverage.get("sourceYears", [])} == EXPECTED_SOURCE_YEARS,
            "validation report source years must cover 91 through 115",
        )
        _require(
            len(coverage.get("answerYears", [])) == EXPECTED_PARSED_YEAR_COUNT,
            "validation report must list 13 parsed years",
        )
        _require(
            len(coverage.get("missingAnswerYears", [])) == 12,
            "validation report must list 12 missing answer years",
        )

    integrity = report.get("integrity")
    if isinstance(integrity, dict):
        for field in (
            "sourceHashMismatches",
            "duplicateQuestionIds",
            "duplicateExamNumbers",
            "invalidOptionKeys",
            "unmappedTopics",
        ):
            value = integrity.get(field, [])
            _require(isinstance(value, list), f"validation report integrity.{field} must be an array")
            _require(not value, f"validation report integrity.{field} must be empty")


def validate_static_assets() -> None:
    required = ("index.html", "styles.css", "app.js", "data.js")
    for filename in required:
        path = DIST / filename
        _require(path.is_file(), f"missing static asset: {path.relative_to(ROOT)}")
        _require(path.stat().st_size > 0, f"static asset is empty: {path.relative_to(ROOT)}")

    parser = _AssetReferenceParser()
    parser.feed((DIST / "index.html").read_text(encoding="utf-8"))
    _require(parser.references, "index.html has no script or link references")
    local_names: set[str] = set()
    for tag, raw_reference in parser.references:
        parsed = urlsplit(raw_reference)
        if parsed.scheme or parsed.netloc or raw_reference.startswith(("#", "data:")):
            continue
        reference = parsed.path
        _require(reference != "", f"empty local {tag} reference in index.html")
        target = (DIST / reference.lstrip("/")).resolve()
        try:
            target.relative_to(DIST.resolve())
        except ValueError as exc:
            raise ProjectCheckError(f"index.html reference escapes dist: {raw_reference}") from exc
        _require(target.is_file(), f"index.html references missing file: {raw_reference}")
        _require(target.stat().st_size > 0, f"index.html references empty file: {raw_reference}")
        local_names.add(target.name)
    _require("styles.css" in local_names, "index.html must reference styles.css")
    _require("data.js" in local_names, "index.html must reference data.js")
    _require("app.js" in local_names, "index.html must reference app.js")


def validate_mobile_touch_targets() -> None:
    """Guard the compact controls that previously fell below 44 CSS pixels."""

    source = (DIST / "styles.css").read_text(encoding="utf-8")
    requirements = {
        ".brand": ("min-height: 44px",),
        ".compact": ("min-height: 44px",),
        ".notice button": ("min-width: 44px", "min-height: 44px"),
        ".text-button": ("min-width: 44px", "min-height: 44px"),
        ".toggle-row": ("min-height: 44px",),
        "footer a": ("min-height: 44px",),
    }
    for selector, declarations in requirements.items():
        match = re.search(rf"{re.escape(selector)}\s*\{{([^}}]+)\}}", source)
        _require(match is not None, f"missing touch-target CSS rule: {selector}")
        block = re.sub(r"\s+", " ", match.group(1))
        for declaration in declarations:
            _require(
                declaration in block,
                f"{selector} must include {declaration} for mobile touch access",
            )


def check_javascript_syntax() -> None:
    node = shutil.which("node")
    _require(node is not None, "Node.js is required for JavaScript syntax checks")
    for filename in ("app.js", "data.js"):
        path = DIST / filename
        result = subprocess.run(
            [node, "--check", str(path)],
            check=False,
            capture_output=True,
            text=True,
        )
        if result.returncode:
            details = (result.stderr or result.stdout).strip()
            raise ProjectCheckError(f"JavaScript syntax check failed for {filename}:\n{details}")


def main() -> int:
    checks = (
        ("official sources", validate_source_manifest),
        ("legacy question bank", validate_legacy_question_bank),
        ("site data bundle", validate_site_data_bundle),
        ("optional standardized bank", validate_optional_standardized_bank),
        ("optional validation report", validate_optional_report),
        ("static assets and HTML references", validate_static_assets),
        ("mobile touch targets", validate_mobile_touch_targets),
        ("JavaScript syntax", check_javascript_syntax),
    )
    try:
        for label, check in checks:
            check()
            print(f"PASS  {label}")
    except (OSError, ProjectCheckError, TypeError, ValueError) as exc:
        print(f"FAIL  {exc}", file=sys.stderr)
        return 1
    print(
        "PASS  baseline: 25 official sources, 13 parsed years, "
        "187 questions, static references, and JavaScript syntax"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
