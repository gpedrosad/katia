import assert from "node:assert/strict";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright-core";

const base = process.argv[2] ?? "http://127.0.0.1:4381";
const pages = [
  ["/", "home"],
  ["/fonoaudiologa-ninos-chillan", "pilar"],
  ["/ads/voz-disfonia-online", "voz"],
];

const browser = await chromium.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});

try {
  for (const [profile, contextOptions] of Object.entries({
    mobile: {
      viewport: { width: 412, height: 823 },
      isMobile: true,
      hasTouch: true,
      deviceScaleFactor: 1.75,
    },
    desktop: {
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    },
  })) {
    const context = await browser.newContext(contextOptions);

    // Conservar la cola y bloquear cualquier envío de prueba a Ads o WhatsApp.
    await context.route("https://www.googletagmanager.com/gtag/**", route =>
      route.fulfill({ contentType: "application/javascript", body: "" }),
    );
    await context.route("https://wa.me/**", route => route.fulfill({ body: "" }));
    await context.route("**/_vercel/insights/script.js", route =>
      route.fulfill({ contentType: "application/javascript", body: "" }),
    );

    for (const [path, name] of pages) {
      const page = await context.newPage();
      const pageErrors = [];
      page.on("pageerror", error => pageErrors.push(error.message));

      const response = await page.goto(base + path, { waitUntil: "networkidle" });
      assert.equal(response.status(), 200);
      assert.equal(await page.getByRole("main").count(), 1);
      // Lighthouse puede omitir el contenido que el navegador difiere fuera del viewport.
      await page.addStyleTag({ content: ".content-auto { content-visibility: visible }" });
      const selectors = ["color-contrast", "label-content-name-mismatch", "landmark-one-main"];
      const axe = async () => await new AxeBuilder({ page }).withRules(selectors).analyze();

      if (name === "home" && profile === "mobile") {
        const menu = page.getByRole("button", { name: /menú/i });
        await menu.click();
        assert.equal(await page.getByRole("navigation").count(), 1);
      }

      if (name === "pilar") {
        assert.equal(await page.getByRole("contentinfo").count(), 1);
        await page.evaluate(() => window.scrollTo(0, 850));
        await page.locator("a.fixed").and(page.getByRole("link", { name: "Agendar evaluación por WhatsApp", exact: true })).waitFor();
      }

      if (name === "voz") {
        const robots = await page.locator('meta[name="robots"]').getAttribute("content");
        assert.equal(robots, "noindex, nofollow");
        const badge = page.getByRole("link", { name: /^5\.0 Google · \d+ reseñas$/ });
        assert.equal(await badge.count(), 1);
        const portrait = page.getByRole("img", { name: /terapia de voz online/ });
        const image = await portrait.evaluate(el => [el.currentSrc, el.naturalWidth]);
        assert.match(image[0], /retrato-480\.[^/]+\.webp$/);
        assert.ok(image[1] > 0);
        assert.equal(await page.locator('link[rel="preload"][as="image"]').count(), 1);

        if (profile === "mobile") {
          const heroCta = page.locator("#ads-cta-hero a");
          const sticky = page.getByRole("link", { name: "Quiero ayuda con mi voz" });
          assert.equal(await sticky.count(), 1);
          await page.evaluate(() => window.scrollTo(0, 920));
          await sticky.nth(1).waitFor();
          assert.equal(await sticky.count(), 2);
          await page.evaluate(() => window.scrollTo(0, 0));
          await page.waitForFunction(() => document.querySelectorAll('a[href*="wa.me"][tabindex="-1"]').length === 1);

          const popup = page.waitForEvent("popup");
          await heroCta.focus();
          await page.keyboard.press("Enter");
          const whatsapp = await popup;
          await whatsapp.waitForURL("https://wa.me/**");
          await whatsapp.close();
          const events = await page.evaluate(() =>
            window.dataLayer
              .filter(item => typeof item.length === "number")
              .map(item => Array.from(item)),
          );
          assert.equal(events.filter(([command]) => command === "config").length, 1);
          assert.ok(events.some(([command, event, options]) =>
            command === "event" && event === "conversion" &&
            options.send_to === "AW-18364805586/rBy6CNrQsNocENLjgrVE",
          ));

          const secondQuestion = page.getByRole("button", { name: "¿Atienden en todo Chile?" });
          await secondQuestion.click();
          assert.equal(await secondQuestion.getAttribute("aria-expanded"), "true");
          assert.equal(await page.getByRole("button", { name: /funciona igual/ }).getAttribute("aria-expanded"), "false");
          await page.waitForFunction(() => getComputedStyle(document.querySelector("#ads-faq-panel-0 p")).opacity === "0");
        }
      }

      const result = await axe();
      const describe = findings => findings.map(finding => ({
        id: finding.id,
        nodes: finding.nodes.map(node => [node.target, node.failureSummary]),
      }));
      const uncertain = result.incomplete.filter(item => item.id === "color-contrast");
      console.log(JSON.stringify({
        profile, path, a11y: describe(result.violations), needsReview: describe(uncertain),
        pageErrors,
      }));
      await page.close();
    }
    await context.close();
  }
} finally {
  await browser.close();
}
