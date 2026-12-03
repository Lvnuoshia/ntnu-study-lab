from __future__ import annotations

import sys
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))

import check_project  # noqa: E402


class StaticSiteTests(unittest.TestCase):
    def test_required_assets_and_html_references(self) -> None:
        check_project.validate_static_assets()

    def test_javascript_syntax(self) -> None:
        check_project.check_javascript_syntax()

    def test_mobile_touch_targets(self) -> None:
        check_project.validate_mobile_touch_targets()


if __name__ == "__main__":
    unittest.main()
