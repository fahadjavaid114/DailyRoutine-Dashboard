"""Browser smoke tests against a running Vite server."""
import os
from unittest import TestCase, main
from playwright.sync_api import sync_playwright

BASE = os.environ.get("DASHBOARD_URL", "http://localhost:4173")

class DashboardTests(TestCase):
    def setUp(self):
        self.engine = sync_playwright().start()
        self.addCleanup(self.engine.stop)
        executable = os.environ.get("CHROMIUM_PATH")
        self.browser = self.engine.chromium.launch(executable_path=executable)
        self.addCleanup(self.browser.close)
        self.page = self.browser.new_page()
        self.errors = []
        self.page.on("pageerror", lambda error: self.errors.append(str(error)))

    def tearDown(self):
        self.assertEqual(self.errors, [])

    def test_tasks(self):
        self.page.goto(BASE)
        field = self.page.get_by_label("New task")
        button = self.page.get_by_role("button", name="Add Task")
        self.assertFalse(button.is_enabled())
        field.fill("  ")
        self.assertFalse(button.is_enabled())
        field.fill("Finish demo")
        field.press("Enter")
        checkbox = self.page.get_by_role("checkbox", name="Finish demo")
        checkbox.check()
        self.assertTrue(checkbox.is_checked())
        self.assertIn("1 of 1 complete", self.page.locator("#tasks").inner_text())
        self.page.get_by_role("button", name="Remove Finish demo").click()
        self.assertEqual(checkbox.count(), 0)

    def test_habits_and_routines(self):
        self.page.goto(BASE)
        exercise = self.page.get_by_role("checkbox", name="Exercise")
        exercise.check()
        self.assertIn("1 of 3 complete", self.page.locator("#habits").inner_text())
        exercise.uncheck()
        routine = self.page.get_by_role("button", name="Toggle Deep Work")
        routine.click()
        self.assertEqual(routine.get_attribute("aria-pressed"), "true")
        routine.click()
        self.assertEqual(routine.get_attribute("aria-pressed"), "false")
        self.page.get_by_role("link", name="Daily Routine").click()
        self.assertTrue(self.page.url.endswith("#routines"))

    def test_practice(self):
        self.page.goto(BASE)
        self.page.get_by_text("React practice components").click()
        self.page.get_by_role("button", name="Increment").click()
        self.assertTrue(self.page.get_by_role("heading", name="Counter: 1").is_visible())
        self.page.get_by_role("button", name="Reset").click()
        self.assertTrue(self.page.get_by_role("heading", name="Counter: 0").is_visible())
        self.page.get_by_label("Live message preview").fill("Example message")
        self.assertTrue(self.page.get_by_text("Example message", exact=True).is_visible())

    def test_legacy_safe_user_input(self):
        from pathlib import Path
        self.page.goto((Path(__file__).resolve().parents[1] / "legacy" / "index.html").as_uri())
        raw_text = "<b>example</b>"
        self.page.locator("#taskInput").fill(raw_text)
        self.page.get_by_role("button", name="Add", exact=True).click()
        self.assertEqual(self.page.locator("#taskList li span").first.inner_text(), raw_text)
        self.assertEqual(self.page.locator("#taskList li b").count(), 0)
        self.page.locator("#taskList input").check()
        self.assertIn("Done", self.page.locator("#taskList").inner_text())

if __name__ == "__main__":
    main()
