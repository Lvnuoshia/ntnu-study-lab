#!/usr/bin/env python3
"""Build an auditable question bank without modifying the legacy answer files."""

from __future__ import annotations

import hashlib
import json
import re
import unicodedata
from collections import defaultdict
from pathlib import Path
from typing import Any


ROOT = Path(__file__).resolve().parents[1]
ANSWER_FILES = (
    ROOT / "work" / "answers_115_108.json",
    ROOT / "work" / "answers_107_100.json",
    ROOT / "work" / "answers_99_91.json",
)
MANIFEST = ROOT / "sources" / "manifest.json"
LEGACY_OUTPUT = ROOT / "sites" / "ntnu-glis-computer-sprint" / "dist" / "data.js"
DATA_DIR = ROOT / "data"
BANK_OUTPUT = DATA_DIR / "question-bank.json"
REPORT_OUTPUT = DATA_DIR / "validation-report.json"
TAXONOMY_OUTPUT = DATA_DIR / "subject-taxonomy.json"

SCHEMA_VERSION = "1.0.0"
TAXONOMY_VERSION = "1.0.0"
EXPECTED_SOURCE_YEARS = set(range(91, 116))
OBJECTIVE = {"single", "multiple", "true_false"}
VALID_TYPES = OBJECTIVE | {"short", "essay", "calculation"}
SOURCE_DEFECT_IDS = {"114-4-10"}

# New topics must be assigned explicitly. This keeps statistics stable instead
# of silently creating a new subject for every spelling variation.
SUBJECT_TAXONOMY: tuple[dict[str, Any], ...] = (
    {
        "id": "computing-foundations",
        "label": "計算機基礎",
        "aliases": [
            "計算機概論", "計算機基礎", "數系", "數字系統", "資料表示",
            "資料格式", "字元編碼", "數位邏輯", "儲存裝置", "多媒體",
            "多媒體與數位化", "資料壓縮", "綜合名詞",
        ],
        "prerequisites": [],
    },
    {
        "id": "computer-architecture",
        "label": "計算機組織",
        "aliases": ["計算機組織"],
        "prerequisites": ["計算機基礎"],
    },
    {
        "id": "operating-systems",
        "label": "作業系統",
        "aliases": ["作業系統", "作業系統排程"],
        "prerequisites": ["計算機基礎"],
    },
    {
        "id": "networks",
        "label": "電腦網路",
        "aliases": [
            "網路", "電腦網路", "網路架構", "網路拓樸", "網路應用協定",
            "無線網路", "資料通訊",
        ],
        "prerequisites": ["計算機基礎"],
    },
    {
        "id": "programming",
        "label": "程式設計",
        "aliases": [
            "程式設計", "Python", "程式語言", "程式追蹤", "遞迴",
            "程式邏輯與遞迴", "JSON", "Web",
        ],
        "prerequisites": ["計算機基礎"],
    },
    {
        "id": "data-structures-algorithms",
        "label": "資料結構與演算法",
        "aliases": [
            "資料結構", "演算法", "排序", "排序演算法", "演算法複雜度",
            "資料結構與程式", "資料結構與雜湊", "離散數學",
        ],
        "prerequisites": ["程式設計基礎"],
    },
    {
        "id": "databases",
        "label": "資料庫",
        "aliases": [
            "資料庫", "SQL", "ER 模型與關聯式設計", "資料庫建模",
            "資料庫正規化", "資料庫設計", "資料庫與資訊檢索",
        ],
        "prerequisites": ["資料表示與基本邏輯"],
    },
    {
        "id": "ai-data-science",
        "label": "人工智慧與資料科學",
        "aliases": [
            "機器學習", "資料探勘", "大數據", "推薦系統", "生成式AI",
            "AI倫理", "AI教育", "數位學習",
        ],
        "prerequisites": ["計算機基礎"],
    },
    {
        "id": "information-retrieval-library",
        "label": "資訊檢索與圖書資訊科技",
        "aliases": [
            "資訊檢索", "圖書資訊科技", "數位圖書館", "數位圖書館與生成式AI",
            "生成式AI與圖書館", "資訊檢索與生成式AI", "資訊素養",
        ],
        "prerequisites": ["計算機基礎"],
    },
    {
        "id": "information-systems-software",
        "label": "資訊系統與軟體工程",
        "aliases": [
            "資訊系統", "系統分析", "系統設計", "系統分析與設計",
            "專案管理", "軟體工程", "軟體授權", "軟體概論", "開放資料",
            "資訊與知識管理",
        ],
        "prerequisites": ["計算機基礎"],
    },
    {
        "id": "information-security",
        "label": "資訊安全",
        "aliases": ["資訊安全"],
        "prerequisites": ["計算機基礎"],
    },
)

DIFFICULTY_HEURISTIC = {
    "id": "question_difficulty_heuristic_v1",
    "status": "estimated_not_empirical",
    "description": "由原題型、題幹長度、配分與核心觀念數估計；不是學生實測難度。",
    "baseScoreByType": {
        "single": 1, "true_false": 1, "multiple": 2, "short": 2,
        "calculation": 3, "essay": 3,
    },
    "bonuses": [
        {"condition": "originalQuestion length >= 160 characters", "points": 1},
        {"condition": "points >= 15", "points": 1},
        {"condition": "coreConcepts count >= 4", "points": 1},
    ],
    "scoreRange": [1, 5],
    "levelByScore": {
        "1": "beginner", "2": "basic", "3": "intermediate",
        "4": "advanced", "5": "challenge",
    },
    "limitations": "僅供初始排序；累積真實作答資料後應另建個人化難度。",
}


def read_json(path: Path) -> Any:
    return json.loads(path.read_text(encoding="utf-8"))


def write_json(path: Path, value: Any) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(
        json.dumps(value, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        for block in iter(lambda: handle.read(1024 * 1024), b""):
            digest.update(block)
    return digest.hexdigest()


def source_page_count(path: Path) -> int | None:
    """Return a conservative page count without adding a PDF dependency."""
    if path.suffix.lower() in {".jpg", ".jpeg", ".png"}:
        return 1
    if path.suffix.lower() != ".pdf":
        return None
    matches = re.findall(rb"/Type\s*/Page\b", path.read_bytes())
    return len(matches) or None


def prompt_fingerprint(prompt: str) -> tuple[str, str]:
    normalized = unicodedata.normalize("NFKC", prompt).casefold()
    normalized = re.sub(r"[\W_]+", "", normalized, flags=re.UNICODE)
    digest = hashlib.sha256(normalized.encode("utf-8")).hexdigest()
    return normalized, digest


def taxonomy_alias_map() -> dict[str, dict[str, Any]]:
    aliases: dict[str, dict[str, Any]] = {}
    for subject in SUBJECT_TAXONOMY:
        for alias in subject["aliases"]:
            if alias in aliases:
                raise ValueError(f"duplicate subject alias: {alias}")
            aliases[alias] = subject
    return aliases


def estimate_difficulty(question: dict[str, Any]) -> dict[str, Any]:
    qtype = str(question["type"])
    score = int(DIFFICULTY_HEURISTIC["baseScoreByType"][qtype])
    reasons = [f"base:{qtype}={score}"]
    if len(str(question["prompt"])) >= 160:
        score += 1
        reasons.append("long_prompt:+1")
    points = question.get("points")
    if isinstance(points, (int, float)) and points >= 15:
        score += 1
        reasons.append("points_at_least_15:+1")
    if len(question.get("keyPoints", [])) >= 4:
        score += 1
        reasons.append("four_or_more_core_concepts:+1")
    score = min(5, max(1, score))
    return {
        "level": DIFFICULTY_HEURISTIC["levelByScore"][str(score)],
        "score": score,
        "status": "estimated",
        "method": DIFFICULTY_HEURISTIC["id"],
        "reasons": reasons,
    }


def canonical_sources(
    manifest: dict[str, Any],
) -> tuple[dict[int, dict[str, Any]], list[dict[str, Any]]]:
    source_by_year: dict[int, dict[str, Any]] = {}
    sources: list[dict[str, Any]] = []
    for raw in manifest.get("exams", []):
        year = int(raw["year"])
        if year in source_by_year:
            raise ValueError(f"duplicate official source year: {year}")
        local_path = ROOT / str(raw["local_path"])
        if not local_path.is_file():
            raise ValueError(f"missing official source file: {local_path}")
        actual_hash = sha256_file(local_path)
        expected_hash = str(raw["sha256"])
        if actual_hash != expected_hash:
            raise ValueError(
                f"source SHA-256 mismatch for {year}: {actual_hash} != {expected_hash}"
            )
        suffix = local_path.suffix.lower().removeprefix(".")
        source = {
            "year": year,
            "subject": str(raw["subject"]).lstrip("§ "),
            "format": "jpg" if suffix in {"jpg", "jpeg"} else suffix,
            "originalFilename": str(raw["filename"]),
            "localPath": str(raw["local_path"]),
            "officialUrl": str(raw["source_url"]),
            "sha256": expected_hash,
            "sha256Status": "verified",
            "pageCount": source_page_count(local_path),
        }
        source_by_year[year] = source
        sources.append(source)
    if set(source_by_year) != EXPECTED_SOURCE_YEARS:
        missing = sorted(EXPECTED_SOURCE_YEARS - set(source_by_year))
        extra = sorted(set(source_by_year) - EXPECTED_SOURCE_YEARS)
        raise ValueError(
            f"official source manifest must contain years 91–115; "
            f"missing={missing}, extra={extra}"
        )
    sources.sort(key=lambda item: item["year"], reverse=True)
    return source_by_year, sources


def validate_legacy_question(
    question: dict[str, Any],
    *,
    year: int,
    index: int,
    seen_ids: set[str],
    seen_numbers: set[tuple[int, str]],
) -> tuple[str, str, list[dict[str, str]], list[str]]:
    qid = str(question.get("id") or f"{year}-{index}").strip()
    if not qid or qid in seen_ids:
        raise ValueError(f"empty or duplicate question id: {qid!r}")
    if not qid.startswith(f"{year}-"):
        raise ValueError(f"{qid}: id must begin with {year}-")
    seen_ids.add(qid)

    number = str(question.get("number") or index).strip()
    if (year, number) in seen_numbers:
        raise ValueError(f"{year}: duplicate original question number {number!r}")
    seen_numbers.add((year, number))

    qtype = str(question.get("type", ""))
    if qtype not in VALID_TYPES:
        raise ValueError(f"{qid}: unsupported type {qtype!r}")
    for field in ("prompt", "modelAnswer", "topic"):
        if not str(question.get(field, "")).strip():
            raise ValueError(f"{qid}: missing {field}")

    raw_options = question.get("options", [])
    raw_answer_keys = question.get("correctOptionKeys", [])
    if not isinstance(raw_options, list) or not isinstance(raw_answer_keys, list):
        raise ValueError(f"{qid}: options and correctOptionKeys must be arrays")
    options: list[dict[str, str]] = []
    option_keys: list[str] = []
    for raw in raw_options:
        if not isinstance(raw, dict):
            raise ValueError(f"{qid}: option must be an object")
        key = str(raw.get("key", "")).strip()
        text = str(raw.get("text", "")).strip()
        if not key or not text:
            raise ValueError(f"{qid}: option key and text are required")
        option_keys.append(key)
        options.append({"key": key, "text": text})
    answer_keys = [str(key) for key in raw_answer_keys]
    if len(option_keys) != len(set(option_keys)):
        raise ValueError(f"{qid}: duplicate option key")
    if len(answer_keys) != len(set(answer_keys)):
        raise ValueError(f"{qid}: duplicate correct option key")
    if not set(answer_keys) <= set(option_keys):
        raise ValueError(f"{qid}: answer key does not match an option")
    if qtype in OBJECTIVE:
        if not options:
            raise ValueError(f"{qid}: objective question must have options")
        if not answer_keys and qid not in SOURCE_DEFECT_IDS:
            raise ValueError(f"{qid}: objective question is missing an answer key")
        if qtype in {"single", "true_false"} and len(answer_keys) != 1:
            if qid not in SOURCE_DEFECT_IDS:
                raise ValueError(f"{qid}: {qtype} question must have one answer key")
    return qid, number, options, answer_keys


def build() -> tuple[dict[str, Any], dict[str, Any], dict[str, Any], dict[str, Any]]:
    exams: list[dict[str, Any]] = []
    for path in ANSWER_FILES:
        data = read_json(path)
        if not isinstance(data, list):
            raise ValueError(f"{path.name}: top level must be an array")
        exams.extend(data)

    manifest = read_json(MANIFEST)
    source_by_year, sources = canonical_sources(manifest)
    year_set = {int(exam["year"]) for exam in exams}
    extra_years = sorted(year_set - EXPECTED_SOURCE_YEARS)
    if extra_years:
        raise ValueError(f"answer bank contains unsupported years: {extra_years}")
    missing_answers = sorted(EXPECTED_SOURCE_YEARS - year_set)

    alias_map = taxonomy_alias_map()
    seen_ids: set[str] = set()
    seen_numbers: set[tuple[int, str]] = set()
    fingerprints: dict[str, list[dict[str, Any]]] = defaultdict(list)
    canonical_questions: list[dict[str, Any]] = []
    pending_page_ids: list[str] = []
    missing_point_ids: list[str] = []
    short_explanation_ids: list[str] = []
    pending_incorrect_reasons = 0
    difficulty_counts: dict[str, int] = defaultdict(int)

    for exam in exams:
        year = int(exam["year"])
        exam["year"] = year
        exam.setdefault("title", f"{year} 學年度計算機概論")
        exam["sourcePath"] = source_by_year[year]["localPath"]
        questions = exam.get("questions")
        if not isinstance(questions, list) or not questions:
            raise ValueError(f"{year}: questions must be a non-empty array")

        for index, question in enumerate(questions, start=1):
            qid, number, options, answer_keys = validate_legacy_question(
                question,
                year=year,
                index=index,
                seen_ids=seen_ids,
                seen_numbers=seen_numbers,
            )
            qtype = str(question["type"])
            topic = str(question["topic"]).strip()
            if topic not in alias_map:
                raise ValueError(
                    f"{qid}: unmapped topic {topic!r}; add a controlled alias"
                )
            subject = alias_map[topic]
            prompt = str(question["prompt"]).strip()
            normalized_prompt, fingerprint = prompt_fingerprint(prompt)
            fingerprints[fingerprint].append(
                {"id": qid, "year": year, "normalizedPrompt": normalized_prompt}
            )

            page = question.get("sourcePage")
            if page is None:
                page_status = "pending_review"
                pending_page_ids.append(qid)
            else:
                if not isinstance(page, int) or isinstance(page, bool) or page < 1:
                    raise ValueError(f"{qid}: sourcePage must be positive or null")
                page_count = source_by_year[year]["pageCount"]
                if page_count is not None and page > page_count:
                    raise ValueError(
                        f"{qid}: page {page} exceeds source page count {page_count}"
                    )
                page_status = (
                    "verified_range" if page_count is not None else "range_unverified"
                )

            is_derived = bool(question.get("isDerived", False))
            parent_id = question.get("derivedFromQuestionId")
            if parent_id is not None:
                parent_id = str(parent_id).strip() or None
            if is_derived and not parent_id:
                raise ValueError(f"{qid}: derived question requires a parent")
            if not is_derived and parent_id:
                raise ValueError(f"{qid}: non-derived question cannot have a parent")

            is_source_defect = qid in SOURCE_DEFECT_IDS
            verification_status = (
                "source_defect" if is_source_defect else "pending_review"
            )
            gradable = not is_source_defect
            issues = ["source_defect"] if is_source_defect else []
            difficulty = estimate_difficulty(question)
            difficulty_counts[difficulty["level"]] += 1

            incorrect_reasons: list[dict[str, Any]] = []
            for option in options:
                if is_source_defect or option["key"] not in answer_keys:
                    incorrect_reasons.append(
                        {
                            "optionKey": option["key"],
                            "status": "pending_review",
                            "reason": None,
                        }
                    )
                    pending_incorrect_reasons += 1

            key_points = [str(item).strip() for item in question.get("keyPoints", [])]
            if any(not item for item in key_points):
                raise ValueError(f"{qid}: keyPoints contains an empty value")
            explanation = str(question.get("explanation", "")).strip()
            if len(explanation) < 40:
                short_explanation_ids.append(qid)
            if question.get("points") is None:
                missing_point_ids.append(qid)

            source = {
                "originalPdfFilename": source_by_year[year]["originalFilename"],
                "localPath": source_by_year[year]["localPath"],
                "page": page,
                "pageStatus": page_status,
                "officialUrl": source_by_year[year]["officialUrl"],
                "sourceIndexUrl": str(manifest["source_index"]),
                "sha256": source_by_year[year]["sha256"],
                "sha256Status": "verified",
            }
            answer_provenance = {
                "sourceType": "ai_inferred",
                "isOfficial": False,
                "officialAnswerAvailable": False,
                "confidence": {
                    "level": "unrated",
                    "score": None,
                    "basis": "舊題庫未記錄人工複核或可信度證據，不推測分數。",
                },
                "verificationStatus": verification_status,
                "verificationNotes": (
                    "原題有 SQL/選項瑕疵，禁止自動計分。"
                    if is_source_defect
                    else "待依官方試題影像逐題人工核對；答案並非校方公布。"
                ),
            }
            canonical = {
                "id": qid,
                "examYear": year,
                "originalNumber": number,
                "originalType": qtype,
                "originalQuestion": prompt,
                "options": options,
                "correctOptionKeys": answer_keys,
                "referenceAnswer": str(question["modelAnswer"]).strip(),
                "answerProvenance": answer_provenance,
                "answerSource": "ai_inferred",
                "answerOfficial": False,
                "answerConfidence": answer_provenance["confidence"],
                "verificationStatus": verification_status,
                "detailedExplanation": explanation,
                "explanationStatus": "legacy_ai_inferred_unverified",
                "incorrectOptionReasons": incorrect_reasons,
                "coreConcepts": key_points,
                "subject": {
                    "id": subject["id"],
                    "label": subject["label"],
                    "legacyTopic": topic,
                    "normalizationStatus": "mapped_by_controlled_alias",
                },
                "difficulty": difficulty,
                "prerequisites": list(subject["prerequisites"]),
                "prerequisiteDerivation": {
                    "method": "conservative_subject_mapping_v1",
                    "status": "estimated",
                    "note": "只使用受控學科對應，不把核心觀念冒充已驗證前置知識。",
                },
                "source": source,
                "points": question.get("points"),
                "gradable": gradable,
                "issues": issues,
                "derived": {
                    "isDerived": is_derived,
                    "derivedFromQuestionId": parent_id,
                },
                "fingerprint": {
                    "algorithm": "nfkc_casefold_alnum_sha256_v1",
                    "sha256": fingerprint,
                },
            }
            canonical_questions.append(canonical)

            # Add canonical fields without removing or renaming fields consumed
            # by the current UI.
            question["id"] = qid
            question["number"] = number
            question.setdefault("options", options)
            question.setdefault("correctOptionKeys", answer_keys)
            question.setdefault("explanation", "")
            question.setdefault("keyPoints", [])
            question.setdefault("points", None)
            question.update(
                {
                    "examYear": year,
                    "originalNumber": number,
                    "originalType": qtype,
                    "originalQuestion": prompt,
                    "referenceAnswer": canonical["referenceAnswer"],
                    "answerSource": "ai_inferred",
                    "answerOfficial": False,
                    "answerConfidence": "unrated",
                    "verificationStatus": verification_status,
                    "detailedExplanation": explanation,
                    "incorrectOptionReasons": incorrect_reasons,
                    "coreConcepts": key_points,
                    "subject": subject["label"],
                    "subjectId": subject["id"],
                    "difficulty": difficulty,
                    "prerequisites": list(subject["prerequisites"]),
                    "source": source,
                    "gradable": gradable,
                    "issues": issues,
                    "isDerived": is_derived,
                    "derivedFromQuestionId": parent_id,
                    "fingerprint": canonical["fingerprint"],
                }
            )

    question_ids = {item["id"] for item in canonical_questions}
    for item in canonical_questions:
        parent_id = item["derived"]["derivedFromQuestionId"]
        if parent_id and parent_id not in question_ids:
            raise ValueError(f"{item['id']}: missing derived parent {parent_id}")
        if parent_id == item["id"]:
            raise ValueError(f"{item['id']}: cannot derive from itself")

    duplicate_groups: list[dict[str, Any]] = []
    same_year_duplicates: list[dict[str, Any]] = []
    for fingerprint, matches in sorted(fingerprints.items()):
        if len(matches) < 2:
            continue
        compact = [{"id": item["id"], "year": item["year"]} for item in matches]
        group = {"fingerprint": fingerprint, "questions": compact}
        if len({item["year"] for item in matches}) > 1:
            duplicate_groups.append(group)
        else:
            same_year_duplicates.append(group)
    if same_year_duplicates:
        raise ValueError(
            f"same-year duplicate prompt fingerprints: {same_year_duplicates}"
        )

    canonical_questions.sort(key=lambda item: (-item["examYear"], item["id"]))
    exams.sort(key=lambda item: int(item["year"]), reverse=True)
    taxonomy = {
        "schemaVersion": TAXONOMY_VERSION,
        "normalizationPolicy": (
            "Legacy topic aliases must be explicitly mapped; unmapped values fail the build."
        ),
        "prerequisitePolicy": (
            "Prerequisites are conservative estimates from subject mapping, not learner evidence."
        ),
        "subjects": [dict(subject) for subject in SUBJECT_TAXONOMY],
    }
    coverage = {
        "sourceYears": sorted(EXPECTED_SOURCE_YEARS, reverse=True),
        "answerYears": sorted(year_set, reverse=True),
        "missingAnswerYears": missing_answers,
        "recentTenYears": {
            "range": [106, 115],
            "available": sorted(year_set & set(range(106, 116)), reverse=True),
            "missing": sorted(set(range(106, 116)) - year_set),
        },
    }
    bank = {
        "schemaVersion": SCHEMA_VERSION,
        "metadata": {
            "title": "臺師大圖資所計算機概論標準化題庫",
            "officialAnswerNotice": str(manifest["official_notice"]),
            "sourceIndexUrl": str(manifest["source_index"]),
            "generatedFrom": [str(path.relative_to(ROOT)) for path in ANSWER_FILES],
            "answerPolicy": (
                "校方未提供答案；現有參考答案逐題標記為 ai_inferred、非官方且待複核。"
            ),
            "pagePolicy": (
                "未經人工核對的原始頁碼保持 null 並標記 pending_review，不推測頁碼。"
            ),
            "difficultyHeuristic": DIFFICULTY_HEURISTIC,
            "subjectTaxonomyVersion": TAXONOMY_VERSION,
            "prerequisitePolicy": taxonomy["prerequisitePolicy"],
        },
        "coverage": coverage,
        "subjects": taxonomy["subjects"],
        "sources": sources,
        "questions": canonical_questions,
    }

    warnings: list[dict[str, Any]] = [
        {
            "code": "missing_answer_years",
            "count": len(missing_answers),
            "message": f"尚未解析年度：{missing_answers}",
        },
        {
            "code": "pending_source_pages",
            "count": len(pending_page_ids),
            "message": "頁碼尚未逐題人工核對，均保持 null。",
        },
        {
            "code": "unverified_ai_answers",
            "count": len(canonical_questions),
            "message": "所有答案皆為非官方 AI 推導，尚無逐題人工驗證紀錄。",
        },
        {
            "code": "pending_incorrect_option_reasons",
            "count": pending_incorrect_reasons,
            "message": "沒有證據的錯誤選項原因保持 pending_review。",
        },
        {
            "code": "short_legacy_explanations",
            "count": len(short_explanation_ids),
            "message": "解析少於 40 字；本次不杜撰補充內容。",
        },
    ]
    if missing_point_ids:
        warnings.append(
            {
                "code": "missing_point_values",
                "count": len(missing_point_ids),
                "message": "部分配分未記錄，保持 null。",
            }
        )
    if duplicate_groups:
        warnings.append(
            {
                "code": "cross_year_duplicate_prompts",
                "count": len(duplicate_groups),
                "message": "跨年相同題幹只報告，不自動刪除。",
            }
        )
    warnings.append(
        {
            "code": "known_source_defect",
            "count": len(SOURCE_DEFECT_IDS),
            "message": "已知原題瑕疵禁止自動計分。",
        }
    )

    report = {
        "schemaVersion": SCHEMA_VERSION,
        "status": "passed_with_warnings",
        "summary": {
            "sourceCount": len(sources),
            "parsedYearCount": len(year_set),
            "questionCount": len(canonical_questions),
            "missingYearCount": len(missing_answers),
            "errorCount": 0,
            "warningCount": len(warnings),
        },
        "coverage": coverage,
        "integrity": {
            "sourceFilesVerified": len(sources),
            "sourceHashMismatches": [],
            "duplicateQuestionIds": [],
            "duplicateExamNumbers": [],
            "invalidOptionKeys": [],
            "unmappedTopics": [],
            "sourcePageChecks": {
                "verifiedRange": len(canonical_questions) - len(pending_page_ids),
                "pending": len(pending_page_ids),
                "invalid": 0,
            },
            "derivedLinkChecks": {
                "derivedQuestionCount": sum(
                    1 for item in canonical_questions if item["derived"]["isDerived"]
                ),
                "invalid": 0,
            },
        },
        "duplicates": {
            "crossYearPromptFingerprints": duplicate_groups,
            "sameYearPromptFingerprints": [],
        },
        "qualityGaps": {
            "unverifiedAiAnswers": len(canonical_questions),
            "pendingSourcePages": len(pending_page_ids),
            "pendingSourcePageQuestionIds": pending_page_ids,
            "pendingIncorrectOptionReasons": pending_incorrect_reasons,
            "missingPointValues": len(missing_point_ids),
            "missingPointQuestionIds": missing_point_ids,
            "shortExplanationsUnder40Chars": len(short_explanation_ids),
            "sourceDefects": sorted(SOURCE_DEFECT_IDS),
            "difficultyDistribution": dict(sorted(difficulty_counts.items())),
        },
        "warnings": warnings,
        "errors": [],
    }
    legacy_sources = [
        {
            "year": item["year"],
            "subject": item["subject"],
            "format": item["format"],
            "filename": item["originalFilename"],
            "sourceUrl": item["officialUrl"],
            "sha256": item["sha256"],
        }
        for item in sources
    ]
    legacy = {
        "schemaVersion": SCHEMA_VERSION,
        "officialNotice": manifest["official_notice"],
        "sourceIndex": manifest["source_index"],
        "coverage": coverage,
        "exams": exams,
        "sources": legacy_sources,
        "validationSummary": report["summary"],
    }
    return bank, report, taxonomy, legacy


def validate_generated_outputs(bank: dict[str, Any], report: dict[str, Any]) -> None:
    required = {
        "id", "examYear", "originalNumber", "originalType", "originalQuestion",
        "options", "correctOptionKeys", "referenceAnswer", "answerProvenance",
        "answerSource", "answerOfficial", "answerConfidence", "verificationStatus",
        "detailedExplanation",
        "incorrectOptionReasons", "coreConcepts", "subject", "difficulty",
        "prerequisites", "source", "gradable", "derived", "fingerprint",
    }
    for question in bank["questions"]:
        missing = required - set(question)
        if missing:
            raise ValueError(
                f"{question.get('id')}: canonical fields missing: {sorted(missing)}"
            )
        provenance = question["answerProvenance"]
        if provenance["isOfficial"] is not False:
            raise ValueError(f"{question['id']}: inferred answer cannot be official")
        if provenance["sourceType"] != "ai_inferred":
            raise ValueError(f"{question['id']}: invalid answer provenance")
    summary = report["summary"]
    if summary["sourceCount"] != len(bank["sources"]):
        raise ValueError("validation summary source count mismatch")
    if summary["questionCount"] != len(bank["questions"]):
        raise ValueError("validation summary question count mismatch")


def main() -> int:
    bank, report, taxonomy, legacy = build()
    validate_generated_outputs(bank, report)
    write_json(BANK_OUTPUT, bank)
    write_json(REPORT_OUTPUT, report)
    write_json(TAXONOMY_OUTPUT, taxonomy)
    LEGACY_OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    LEGACY_OUTPUT.write_text(
        "window.EXAM_DATA = "
        + json.dumps(legacy, ensure_ascii=False, indent=2)
        + ";\n",
        encoding="utf-8",
    )
    print(f"wrote {BANK_OUTPUT}")
    print(f"wrote {REPORT_OUTPUT}")
    print(f"wrote {TAXONOMY_OUTPUT}")
    print(f"wrote {LEGACY_OUTPUT}")
    print(
        "sources: {sourceCount}; years: {parsedYearCount}; questions: "
        "{questionCount}; missing years: {missingYearCount}".format(
            **report["summary"]
        )
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
