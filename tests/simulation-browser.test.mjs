import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import test from "node:test";
import { createRequire } from "node:module";
const { chromium } = createRequire(join(process.env.MEDRIG_PLAYWRIGHT_DIR || process.cwd(), "package.json"))("playwright");

const base = process.env.MEDRIG_TEST_URL || "http://127.0.0.1:3000";
const output = process.env.MEDRIG_SCREENSHOTS || join(tmpdir(), "medrig-simulation-screenshots");
await mkdir(output, { recursive: true });

for (const [device, viewport] of [
  ["desktop", { width: 1440, height: 900 }],
  ["mobile", { width: 390, height: 844 }],
]) {
  test("Simulation discovery and cardiac controls work on " + device, async () => {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage({ viewport, reducedMotion: "reduce" });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    const screenshot = async name => page.screenshot({ path: join(output, device + "-" + name + ".png") });
    const noOverflow = async () => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 2), "page must fit the viewport width");
    try {
      const response = await page.goto(base + "/simulations", { waitUntil: "networkidle" });
      assert.equal(response.status(), 200);
      await page.getByRole("heading", { name: "Simulation Studio", exact: true }).waitFor();
      await noOverflow();
      const total = await page.getByRole("status").filter({ hasText: /\d+ of \d+ simulations/ }).innerText();
      await screenshot("library");
      await page.getByLabel("Find a simulation").fill("cardiac cycle");
      await page.getByRole("status").filter({ hasText: "1 of " }).waitFor();
      await page.getByLabel("Activity type").selectOption("Scientific data lab");
      await page.getByRole("heading", { name: "No matching simulations" }).waitFor();
      await page.getByRole("button", { name: "Show all simulations" }).click();
      await page.getByRole("status").filter({ hasText: total }).waitFor();
      await page.getByRole("link", { name: "Open cardiac simulation" }).click();
      await page.getByRole("heading", { name: "Atrial systole", exact: true }).waitFor();
      await noOverflow();
      await screenshot("player");
      await page.getByRole("button", { name: "Pin phase for comparison" }).click();
      await page.getByRole("button", { name: "Isovolumetric contraction", exact: true }).click();
      await page.getByRole("heading", { name: "Isovolumetric contraction", exact: true }).waitFor();
      const comparison = page.getByRole("table", { name: "Current and pinned phase readouts" });
      await comparison.waitFor();
      assert.match(await comparison.innerText(), /Pinned: Atrial systole/);
      assert.match(await comparison.innerText(), /130 mL \(unchanged\)/);
      await screenshot("comparison");
      await page.getByRole("button", { name: "Clear pinned phase" }).click();
      assert.equal(await comparison.count(), 0);
      const slider = page.getByRole("slider", { name: /Scrub through phases/ });
      await slider.press("End");
      await page.getByRole("heading", { name: "Reduced filling (diastasis)" }).waitFor();
      await page.getByRole("checkbox", { name: "Repeat cycle" }).uncheck();
      await page.getByRole("button", { name: "Play", exact: true }).click();
      await page.getByRole("heading", { name: "Atrial systole", exact: true }).waitFor();
      await page.getByRole("button", { name: "Pause", exact: true }).click();
      await page.getByRole("button", { name: "Restart", exact: true }).click();
      await page.getByRole("heading", { name: "Atrial systole", exact: true }).waitFor();
      await noOverflow();
      assert.deepEqual(errors, [], "no browser runtime exceptions");
    } finally {
      await browser.close();
    }
  });
}
