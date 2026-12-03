from __future__ import annotations

import sys
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))

import check_project  # noqa: E402


class DataIntegrityTests(unittest.TestCase):
    def test_official_source_baseline_and_hashes(self) -> None:
        manifest = check_project.validate_source_manifest(verify_hashes=True)
        self.assertEqual(25, len(manifest["exams"]))
        self.assertEqual(set(range(91, 116)), {int(item["year"]) for item in manifest["exams"]})

    def test_legacy_question_bank_baseline(self) -> None:
        exams = check_project.validate_legacy_question_bank()
        self.assertEqual(13, len(exams))
        self.assertEqual(187, sum(len(exam["questions"]) for exam in exams))

    def test_site_bundle_preserves_baseline(self) -> None:
        payload = check_project.validate_site_data_bundle()
        self.assertEqual(25, len(payload["sources"]))
        self.assertEqual(13, len(payload["exams"]))
        self.assertEqual(187, sum(len(exam["questions"]) for exam in payload["exams"]))

    def test_optional_standardized_artifacts(self) -> None:
        check_project.validate_optional_standardized_bank()
        check_project.validate_optional_report()


if __name__ == "__main__":
    unittest.main()
