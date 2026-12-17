import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "./test";

const hubs = [
  { path: "/train", title: "Train" },
  { path: "/eat", title: "Eat" },
  { path: "/track", title: "Track" },
  { path: "/tools", title: "Tools" },
] as const;

for (const hub of hubs) {
  test(`@a11y ${hub.title} hub is linked, responsive and accessible`, async ({
    page,
  }) => {
    await page.goto(hub.path);
    await expect(
      page.getByRole("heading", { name: hub.title, level: 1 }),
    ).toBeVisible();
    await expect(page.getByText(/coming soon/i)).toHaveCount(0);
    for (const width of [320, 375, 393, 768, 1024, 1280, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      for (const theme of ["light", "dark"] as const) {
        await page.evaluate(
          (value) => (document.documentElement.dataset.theme = value),
          theme,
        );
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          `${hub.path} at ${width}px in ${theme} mode`,
        ).toBe(true);
        expect(
          (
            await new AxeBuilder({ page })
              .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
              .analyze()
          ).violations,
          `${hub.path} at ${width}px in ${theme} mode`,
        ).toEqual([]);
      }
    }
  });
}

test("Tools hub converts existing units and calculates symmetric plates", async ({
  page,
}) => {
  await page.goto("/tools");
  await expect(
    page.getByRole("status").filter({ hasText: "154.324 lb" }),
  ).toBeVisible();
  await expect(
    page.getByRole("status").filter({ hasText: "3.107 mile" }),
  ).toBeVisible();
  await expect(
    page.getByRole("status").filter({ hasText: "Load 100 kg total" }),
  ).toBeVisible();
  await expect(
    page.getByRole("status").filter({ hasText: "25 kg + 15 kg" }),
  ).toBeVisible();
  await page.locator("#plate-unit").selectOption("lb");
  await expect(page.locator("#plate-unit")).toHaveValue("lb");
  await expect(
    page.getByRole("status").filter({ hasText: "Load 225 lb total" }),
  ).toBeVisible();
});

test("hub routes expose the central plans, history and analytics journeys", async ({
  page,
}) => {
  await page.goto("/train");
  await expect(
    page.getByRole("link", { name: /personal workout plans/i }),
  ).toHaveAttribute("href", "/workout/plans");
  await expect(
    page.getByRole("link", { name: /workout history/i }),
  ).toHaveAttribute("href", "/workout/history");

  await page.goto("/eat");
  await expect(
    page.getByRole("link", { name: /meal plans and grocery lists/i }),
  ).toHaveAttribute("href", "/meal-plans");
  await expect(
    page.getByRole("link", { name: /^Add food or fluid/i }),
  ).toHaveAttribute("href", "/nutrition/add");

  await page.goto("/track");
  await expect(
    page.getByRole("link", { name: /sleep history/i }),
  ).toHaveAttribute("href", "/sleep/history");
  await expect(
    page.getByRole("link", { name: /progress dashboard/i }),
  ).toHaveAttribute("href", "/progress");
  await expect(page.getByRole("link", { name: /analytics/i })).toHaveAttribute(
    "href",
    "/analytics",
  );
});
