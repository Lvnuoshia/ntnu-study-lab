#!/usr/bin/env python3
"""Download official NTNU GLIS computer-introduction entrance exams.

The NTNU Library index is hierarchical (college -> year -> institute ->
subject -> PDF).  This script follows only the Education College / GLIS path
and records a reproducible manifest for every file it finds.
"""

from __future__ import annotations

import hashlib
import html
import json
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from dataclasses import asdict, dataclass
from pathlib import Path


BASE = "https://www.lib.ntnu.edu.tw/collections/"
EDUCATION_INDEX = urllib.parse.urljoin(
    BASE,
    "collection_02.jsp?id=98E21745-E968-F1FF-48A6-62A23433A4FD",
)
USER_AGENT = "Mozilla/5.0 (compatible; NTNU-GLIS-study-archive/1.0)"
ROOT = Path(__file__).resolve().parents[1]
PDF_DIR = ROOT / "sources" / "pdfs"
MANIFEST_PATH = ROOT / "sources" / "manifest.json"


@dataclass
class Exam:
    year: int
    year_label: str
    subject: str
    filename: str
    source_url: str
    local_path: str
    sha256: str


def fetch(url: str, *, binary: bool = False) -> bytes | str:
    last_error: Exception | None = None
    for attempt in range(3):
        try:
            request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
            with urllib.request.urlopen(request, timeout=45) as response:
                payload = response.read()
                charset = response.headers.get_content_charset() or "utf-8"
            break
        except (urllib.error.URLError, TimeoutError) as error:
            last_error = error
            if attempt == 2:
                raise
            time.sleep(0.5 * (attempt + 1))
    else:  # pragma: no cover - the loop always breaks or raises
        raise RuntimeError(last_error)
    if binary:
        return payload
    return payload.decode(charset, errors="replace")


def anchors(document: str) -> list[tuple[str, str]]:
    matches = re.findall(
        r'<a\b[^>]*href=["\']([^"\']+)["\'][^>]*>(.*?)</a>',
        document,
        flags=re.IGNORECASE | re.DOTALL,
    )
    cleaned: list[tuple[str, str]] = []
    for href, inner in matches:
        text = re.sub(r"<[^>]+>", "", inner)
        text = html.unescape(re.sub(r"\s+", " ", text)).strip()
        cleaned.append((html.unescape(href), text))
    return cleaned


def chinese_number(value: str) -> int:
    digits = {"零": 0, "一": 1, "二": 2, "三": 3, "四": 4,
              "五": 5, "六": 6, "七": 7, "八": 8, "九": 9}
    if "十" not in value:
        return digits[value]
    left, right = value.split("十", 1)
    tens = digits[left] if left else 1
    ones = digits[right] if right else 0
    return tens * 10 + ones


def academic_year(label: str) -> int:
    arabic = re.search(r"\d+", label)
    if arabic:
        return int(arabic.group())
    chinese = label.removesuffix("學年度")
    return chinese_number(chinese)


def year_links(document: str) -> list[tuple[int, str, str]]:
    rows = []
    for href, label in anchors(document):
        if not label.endswith("學年度"):
            continue
        try:
            year = academic_year(label)
        except (KeyError, ValueError):
            continue
        rows.append((year, label, urllib.parse.urljoin(BASE, href)))
    deduped = {year: (year, label, url) for year, label, url in rows}
    return [deduped[year] for year in sorted(deduped, reverse=True)]


def find_link(document: str, predicate) -> tuple[str, str] | None:
    for href, text in anchors(document):
        if predicate(text, href):
            return urllib.parse.urljoin(BASE, href), text
    return None


def safe_filename(year: int, original: str, payload: bytes) -> str:
    suffix = Path(original).suffix.lower()
    if payload.startswith(b"%PDF"):
        suffix = ".pdf"
    elif payload.startswith(b"\xff\xd8\xff"):
        suffix = ".jpg"
    elif not suffix:
        suffix = ".bin"
    return f"{year}_ntnu_glis_computer_intro{suffix}"


def main() -> int:
    PDF_DIR.mkdir(parents=True, exist_ok=True)
    previous: dict[int, dict[str, object]] = {}
    if MANIFEST_PATH.exists():
        previous_data = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
        previous = {
            int(item["year"]): item for item in previous_data.get("exams", [])
        }
    index = fetch(EDUCATION_INDEX)
    assert isinstance(index, str)
    years = year_links(index)
    exams: list[Exam] = []
    missing: list[dict[str, object]] = []

    for year, year_label, year_url in years:
        try:
            year_page = fetch(year_url)
            assert isinstance(year_page, str)
            institute = find_link(
                year_page,
                lambda text, _href: text.strip() == "圖書資訊學研究所",
            )
            if institute is None:
                missing.append({"year": year, "reason": "no GLIS listing"})
                continue

            institute_page = fetch(institute[0])
            assert isinstance(institute_page, str)
            subject = find_link(
                institute_page,
                lambda text, _href: "計算機概論" in text,
            )
            if subject is None:
                missing.append({"year": year, "reason": "no computer subject"})
                continue

            subject_page = fetch(subject[0])
            assert isinstance(subject_page, str)
            pdf = find_link(
                subject_page,
                lambda _text, href: "sec_file.jsp" in href,
            )
            if pdf is None:
                missing.append({"year": year, "reason": "no PDF link"})
                continue

            pdf_url, original_name = pdf
            expected_suffix = Path(original_name).suffix.lower()
            cached = PDF_DIR / f"{year}_ntnu_glis_computer_intro{expected_suffix}"
            if expected_suffix and cached.exists():
                payload = cached.read_bytes()
            else:
                payload = fetch(pdf_url, binary=True)
                assert isinstance(payload, bytes)
            filename = safe_filename(year, original_name, payload)
            destination = PDF_DIR / filename
            destination.write_bytes(payload)
            digest = hashlib.sha256(payload).hexdigest()
            exams.append(
                Exam(
                    year=year,
                    year_label=year_label,
                    subject=subject[1],
                    filename=original_name,
                    source_url=pdf_url,
                    local_path=str(destination.relative_to(ROOT)),
                    sha256=digest,
                )
            )
            print(f"downloaded {year}: {original_name} ({len(payload):,} bytes)")
            time.sleep(0.15)
        except (urllib.error.URLError, TimeoutError, OSError) as error:
            if year in previous:
                exams.append(Exam(**previous[year]))
                print(f"preserved {year} from prior manifest after: {error}")
            else:
                missing.append({"year": year, "reason": f"download error: {error}"})
                print(f"warning {year}: {error}", file=sys.stderr)

    manifest = {
        "source_index": EDUCATION_INDEX,
        "official_notice": "所有考古題均不提供解答",
        "exams": [asdict(exam) for exam in exams],
        "missing_or_unlisted": missing,
    }
    MANIFEST_PATH.write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    print(f"saved manifest: {MANIFEST_PATH}")
    print(f"official exam files found: {len(exams)}")
    return 0 if exams else 1


if __name__ == "__main__":
    raise SystemExit(main())
