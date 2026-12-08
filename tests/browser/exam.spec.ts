import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFile } from "node:fs/promises";
test("home is readable, responsive and accessible", async ({ page }) => {
  await page.goto("./");
  await expect(
    page.getByRole("heading", { name: /Practice the thinking/ }),
  ).toBeVisible();
  await expect(page.getByRole("complementary")).toContainText(
    /560\s*original practice questions/,
  );
  await page.screenshot({ path: "qa/home-desktop.png", fullPage: true });
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: "qa/home-mobile.png", fullPage: true });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});
test("MCQ practice saves, submits, explains and retries", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("button", { name: /02 Topic practice/ }).click();
  await page.getByLabel("Question types").selectOption("mcq");
  await page.getByLabel("Session length").selectOption("10");
  await page.getByRole("button", { name: /Start topic practice/ }).click();
  await expect(
    page.getByRole("heading", { name: "Question 1 of 10" }),
  ).toBeVisible();
  await expect(page.getByText("Why this matters", { exact: true })).toHaveCount(
    0,
  );
  await page.getByRole("radio").first().check();
  await page.getByRole("button", { name: "⚐ Flag for review" }).click();
  await expect(
    page.getByText("Saved in this browser", { exact: true }),
  ).toBeVisible();
  await page.reload();
  await expect(page.getByRole("radio").first()).toBeChecked();
  await page
    .getByRole("button", { name: "Submit & check", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page
    .getByRole("button", { name: "Submit attempt", exact: true })
    .click();
  await expect(
    page.getByText("Why this matters", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Correct answer", { exact: false }).first(),
  ).toBeVisible();
  await page.screenshot({ path: "qa/review-desktop.png", fullPage: true });
  await page.getByRole("button", { name: /Retry missed & flagged/ }).click();
  await expect(
    page.getByRole("heading", { name: "Targeted retry", exact: true }),
  ).toBeVisible();
  await expect(page.getByRole("radio").first()).not.toBeChecked();
});
test("written rubric is pending until every criterion is marked", async ({
  page,
}) => {
  await page.goto("./");
  await page.getByRole("button", { name: /02 Topic practice/ }).click();
  await page.getByLabel("Question types").selectOption("written");
  await page.getByLabel("Session length").selectOption("10");
  await page.getByRole("button", { name: /Start topic practice/ }).click();
  await page
    .getByRole("textbox", { name: "Your written answer" })
    .fill(
      "My reasoning should be assessed against each criterion, not matched to exact wording.",
    );
  await page
    .getByRole("button", { name: "Submit & check", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Submit attempt", exact: true })
    .click();
  await expect(page.getByText("Pending", { exact: true })).toBeVisible();
  await expect(
    page.getByText(
      "My reasoning should be assessed against each criterion, not matched to exact wording.",
      { exact: true },
    ),
  ).toBeVisible();
  const rubrics = page.getByRole("combobox", { name: /Mark:/ });
  const count = await rubrics.count();
  expect(count).toBeGreaterThanOrEqual(2);
  for (let i = 0; i < count; i++)
    await rubrics.nth(i).selectOption(i === 0 ? "0.5" : "1");
  await expect(page.getByText("Pending", { exact: true })).toHaveCount(0);
  await page.screenshot({ path: "qa/written-review.png", fullPage: true });
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await page.reload();
  await expect(
    page.getByRole("combobox", { name: /Mark:/ }).first(),
  ).toHaveValue("0.5");
});
test("full mock has52 questions and timed mode never forces submission", async ({
  page,
}) => {
  await page.clock.install();
  await page.goto("./");
  await page.getByLabel("Add a 90-minute warning timer").check();
  await page.getByRole("button", { name: /Start full-course mock/ }).click();
  await expect(
    page.getByRole("heading", { name: "Question 1 of 52" }),
  ).toBeVisible();
  await expect(page.getByText("Time remaining", { exact: true })).toBeVisible();
  await page.clock.fastForward(91 * 60 * 1000);
  await expect(
    page.getByText(/Your 90-minute practice window has ended/),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Submit & check", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Combined practice score", { exact: true }),
  ).toHaveCount(0);
});
test("entire bank includes optional tools and can be resumed on mobile", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./");
  await page.getByRole("button", { name: /03 Entire question bank/ }).click();
  await page.getByLabel("Include optional Altair & D3 tools").check();
  await page.getByRole("button", { name: /Start entire bank/ }).click();
  await expect(
    page.getByRole("heading", { name: "Question 1 of 560" }),
  ).toBeVisible();
  await page.getByRole("button", { name: /Question navigator/ }).click();
  await page.getByRole("button", { name: /Question 560, / }).click();
  await expect(
    page.getByRole("heading", { name: "Question 560 of 560" }),
  ).toBeVisible();
  await page.screenshot({ path: "qa/exam-mobile.png", fullPage: true });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});
test("storage failure is explicit, and keyboard can reach the exam controls", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "indexedDB", {
      value: {
        open() {
          throw new Error("Storage blocked for test");
        },
      },
    });
  });
  await page.goto("./");
  await expect(page.getByRole("alert")).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(
    page.getByText("Skip to content", { exact: true }),
  ).toBeFocused();
  await page.getByRole("button", { name: /Start full-course mock/ }).click();
  await expect(
    page.getByRole("heading", { name: "Question 1 of 52" }),
  ).toBeVisible();
  await expect(page.getByText("Not saved", { exact: true })).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Download backup", exact: true }),
  ).toBeVisible();
});
test("invalid imports are rejected without changing attempt history", async ({
  page,
}) => {
  await page.goto("./");
  await page.getByLabel("Import progress backup").setInputFiles({
    name: "bad.json",
    mimeType: "application/json",
    buffer: Buffer.from('{"schemaVersion":999}'),
  });
  await expect(page.getByRole("alert")).toContainText(
    "Unsupported backup version",
  );
  await expect(
    page.getByText("Your first attempt starts here.", { exact: true }),
  ).toBeVisible();
});
test("exported progress restores answers and navigation on a fresh device", async ({
  page,
  browser,
}) => {
  await page.goto("./");
  await page.getByRole("button", { name: /02 Topic practice/ }).click();
  await page.getByLabel("Question types").selectOption("written");
  await page.getByLabel("Session length").selectOption("10");
  await page.getByRole("button", { name: /Start topic practice/ }).click();
  await page
    .getByRole("textbox", { name: "Your written answer" })
    .fill("A compatible denominator is essential when comparing rates.");
  await page.getByRole("button", { name: "⚐ Flag for review" }).click();
  const downloadPromise = page.waitForEvent("download");
  await page
    .getByRole("button", { name: "Export progress", exact: true })
    .click();
  const download = await downloadPromise;
  const buffer = await readFile((await download.path())!);
  const other = await browser.newContext();
  const fresh = await other.newPage();
  await fresh.goto("http://127.0.0.1:5174/si649-exam-practice/");
  await fresh.getByLabel("Import progress backup").setInputFiles({
    name: "progress.json",
    mimeType: "application/json",
    buffer,
  });
  await expect(fresh.getByText(/Imported 1 attempts/)).toBeVisible();
  await fresh.getByRole("button", { name: /Resume attempt/ }).click();
  await expect(
    fresh.getByRole("textbox", { name: "Your written answer" }),
  ).toHaveValue("A compatible denominator is essential when comparing rates.");
  await expect(
    fresh.getByRole("button", { name: "⚑ Flagged" }),
  ).toHaveAttribute("aria-pressed", "true");
  await fresh.getByText("Skip to content", { exact: true }).focus();
  await fresh.keyboard.press("Enter");
  await expect(fresh.locator("#main-content")).toBeFocused();
  await expect(
    fresh.getByRole("heading", { name: "Question 1 of 10" }),
  ).toBeVisible();
  await other.close();
});
test("temporary storage failure retains work until an explicit retry succeeds", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const original = indexedDB.open.bind(indexedDB);
    Object.defineProperty(window, "studyStorageBlocked", {
      value: false,
      writable: true,
    });
    indexedDB.open = (...args: Parameters<IDBFactory["open"]>) => {
      if (
        (window as unknown as { studyStorageBlocked: boolean })
          .studyStorageBlocked
      )
        throw new Error("Temporary storage outage");
      return original(...args);
    };
  });
  await page.goto("./");
  await page.getByRole("button", { name: /02 Topic practice/ }).click();
  await page.getByLabel("Question types").selectOption("written");
  await page.getByLabel("Session length").selectOption("10");
  await page.evaluate(() => {
    (
      window as unknown as { studyStorageBlocked: boolean }
    ).studyStorageBlocked = true;
  });
  await page.getByRole("button", { name: /Start topic practice/ }).click();
  await page
    .getByRole("textbox", { name: "Your written answer" })
    .fill("Keep this response despite a temporary write failure.");
  await expect(page.getByText("Not saved", { exact: true })).toBeVisible();
  await page.evaluate(() => {
    (
      window as unknown as { studyStorageBlocked: boolean }
    ).studyStorageBlocked = false;
  });
  await page
    .getByRole("button", { name: "Try saving again", exact: true })
    .click();
  await expect(
    page.getByText("Saved in this browser", { exact: true }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("textbox", { name: "Your written answer" }),
  ).toHaveValue("Keep this response despite a temporary write failure.");
});

test("check an MCQ in place using its shuffled option order", async ({
  page,
}) => {
  await page.goto("./");
  await page.getByRole("button", { name: /02 Topic practice/ }).click();
  await page.getByLabel("Question types").selectOption("mcq");
  await page.getByLabel("Session length").selectOption("10");
  await page.getByRole("button", { name: /Start topic practice/ }).click();
  const id = await page.locator(".question-controls > span").innerText();
  const topic = JSON.parse(
    await readFile("src/content/topics/" + id.split("-")[0] + ".json", "utf8"),
  );
  const question = topic.find((q: { id: string }) => q.id === id);
  const correct = question.options.find(
    (o: { id: string }) => o.id === question.correctOptionId,
  );
  const wrong = question.options.find(
    (o: { id: string }) => o.id !== question.correctOptionId,
  );
  const check = page.getByRole("button", { name: "Check answer", exact: true });
  const result = page.locator(".choices [role=status]");
  await expect(check).toBeDisabled();
  const choose = (id: string) =>
    page.locator('.choices input[value="' + id + '"]').check();
  await choose(wrong.id);
  await check.click();
  await expect(result).toContainText("Incorrect.");
  await expect(result).toContainText(wrong.explanation.replaceAll("`", ""));
  await expect(result).toContainText(correct.text.replaceAll("`", ""));
  await choose(correct.id);
  await expect(result).toBeEmpty();
  await check.click();
  await expect(result).toContainText("Correct.");
  await expect(result).toContainText(correct.explanation.replaceAll("`", ""));
  await page.getByRole("button", { name: "Clear answer" }).click();
  await expect(result).toBeEmpty();
  await expect(check).toBeDisabled();
  await choose(wrong.id);
  await check.click();
  await page.getByRole("button", { name: /Next question/ }).click();
  await expect(result).toBeEmpty();
});

test("Final Prep opens in source order, checks MCQs and resumes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./");
  const moduleLink = page.getByRole("navigation").getByRole("link", { name: "Final Prep" });
  await moduleLink.click();
  await expect(page).toHaveURL(/#final-prep$/);
  await expect(page.getByRole("heading", { name: "Final Prep", exact: true })).toBeVisible();
  await page.goBack();
  await expect(page.getByRole("link", { name: "Open Final Prep" })).toBeVisible();
  await page.goForward();
  await page.reload();
  await page.getByRole("button", { name: "Start Final Prep" }).click();
  await expect(page.getByRole("heading", { name: "Question 1 of 18" })).toBeVisible();
  await expect(page.locator(".stem")).toContainText("What is information visualization?");
  await page.getByLabel("Your written answer").fill("A visual representation helps a reader reason about data.");
  await page.getByRole("button", { name: /Next question/ }).click();
  await page.locator('.choices input[value="b"]').check();
  await page.getByRole("button", { name: "Check answer", exact: true }).click();
  await expect(page.locator(".choices [role=status]")).toContainText("Incorrect.");
  await expect(page.locator(".choices [role=status]")).toContainText("One clinic had a single extreme day");
  await expect(page.getByText("Saved in this browser", { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { name: "Question 2 of 18" })).toBeVisible();
  await expect(page.locator('.choices input[value="b"]')).toBeChecked();
  await moduleLink.click();
  await page.getByRole("button", { name: "Resume Final Prep" }).click();
  await expect(page.getByRole("heading", { name: "Question 2 of 18" })).toBeVisible();
});
