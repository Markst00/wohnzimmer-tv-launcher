import unittest
from html.parser import HTMLParser
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


class LauncherParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags = []
        self.links = []

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        self.tags.append((tag, attributes))
        if tag == "a":
            self.links.append(attributes)


class LauncherPageTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.html = (ROOT / "index.html").read_text(encoding="utf-8")
        cls.parser = LauncherParser()
        cls.parser.feed(cls.html)

    def test_page_has_german_document_and_launcher_landmark(self):
        html_tag = next(attrs for tag, attrs in self.parser.tags if tag == "html")
        main_tag = next(attrs for tag, attrs in self.parser.tags if tag == "main")

        self.assertEqual(html_tag["lang"], "de")
        self.assertEqual(main_tag["id"], "launcher")

    def test_youtube_opens_official_site_from_keyboard_accessible_tile(self):
        youtube_links = [
            link for link in self.parser.links
            if link.get("href") == "https://www.youtube.com/"
        ]

        self.assertEqual(len(youtube_links), 1)
        self.assertEqual(youtube_links[0].get("aria-label"), "YouTube öffnen")
        self.assertIn("data-launcher-item", youtube_links[0])

    def test_local_styles_and_keyboard_script_are_loaded(self):
        stylesheet = any(
            tag == "link" and attrs.get("href") == "styles.css"
            for tag, attrs in self.parser.tags
        )
        script = any(
            tag == "script" and attrs.get("src") == "app.js"
            for tag, attrs in self.parser.tags
        )

        self.assertTrue(stylesheet)
        self.assertTrue(script)


if __name__ == "__main__":
    unittest.main()
