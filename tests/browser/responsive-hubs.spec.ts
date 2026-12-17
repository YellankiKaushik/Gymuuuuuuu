import { expect, settleLayout, test } from "./test";

const routes = [
  ["Train", "/train"],
  ["Eat", "/eat"],
  ["Track", "/track"],
  ["Tools", "/tools"],
  ["Incline dumbbell press", "/exercises/incline-dumbbell-bench-press"],
  ["Decline push-up", "/exercises/decline-push-up"],
  ["Dumbbell chest fly", "/exercises/dumbbell-chest-fly"],
  ["Cable chest fly", "/exercises/cable-chest-fly"],
  ["Barbell bent-over row", "/exercises/barbell-bent-over-row"],
  ["Romanian deadlift", "/exercises/romanian-deadlift"],
] as const;
const viewports = [
  [320, 800],
  [375, 812],
  [393, 852],
  [768, 1024],
  [1024, 768],
  [1280, 720],
  [1440, 900],
] as const;

for (const [label, path] of routes)
  for (const [width, height] of viewports)
    test(`responsive ${label} at ${width}px`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.setViewportSize({ width, height });
      await page.goto(path);
      await settleLayout(page);
      await expect(page.getByRole("main")).toBeVisible();
      const heading = page.locator("h1").first();
      await expect(heading).toBeVisible();
      await expect(heading).not.toHaveText(/page not found|coming soon/i);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
        `${label} should not scroll horizontally at ${width}px`,
      ).toBe(true);
      expect(errors).toEqual([]);
    });
