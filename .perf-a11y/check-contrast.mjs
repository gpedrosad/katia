import sharp from "sharp";
import { chromium } from "playwright-core";

const start = "http://127.0.0.1:4381";
const browser = await chromium.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
const targets = [
  ["/", "main section:first-child", ".border-rose-600"],
  ["/", "main section:first-child", "[data-speakable] a"],
  ["/fonoaudiologa-ninos-chillan", "main section:first-child", "nav ol a"],
  ["/ads/voz-disfonia-online", "main section:first-child", "#ads-cta-hero p"],
  ["/ads/voz-disfonia-online", "main section:first-child", "div.bg-gradient-to-t > p:nth-child(1)"],
  ["/ads/voz-disfonia-online", "main section:first-child", "div.bg-gradient-to-t > p:nth-child(2)"],
];

function luminance(rgb) {
  return rgb.map(channel => {
    const s = channel / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  }).reduce((value, channel, i) => value + channel * [0.2126, 0.7152, 0.0722][i], 0);
}
function ratio(fg, bg) {
  const first = luminance(fg.slice(0, 3).map((channel, i) =>
    channel * (fg[3] / 255) + bg[i] * (1 - fg[3] / 255),
  ));
  const second = luminance(bg);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}
try {
  for (const width of [360, 412, 768, 1440]) {
    const context = await browser.newContext({
      viewport: { width, height: 990 }, reducedMotion: "reduce",
    });
    await context.route("https://www.googletagmanager.com/**", route =>
      route.fulfill({ contentType: "application/javascript", body: "" }),
    );
    const page = await context.newPage();
    for (const [path, scope, selector] of targets) {
      if (page.url() !== start + path) await page.goto(start + path, { waitUntil: "networkidle" });
      const element = page.locator(scope).locator(selector).first();
      if (selector.includes("nav ol") || selector.includes("border-rose-600")) {
        await element.hover();
      }
      const { foreground, threshold } = await element.evaluate(el => {
        // Tomar el área de texto para no incluir fondos externos al rótulo.
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        const style = getComputedStyle(el);
        ctx.fillStyle = style.color;
        ctx.fillRect(0, 0, 1, 1);
        const foreground = [...ctx.getImageData(0, 0, 1, 1).data];
        const size = parseFloat(style.fontSize);
        const threshold = size >= 24 || (size >= 18.6667 && Number(style.fontWeight) >= 700) ? 3 : 4.5;
        return { foreground, threshold };
      });
      const region = page.locator(scope).first();
      await region.evaluate(el => el.dataset.contrastRegion = "true");
      const hiddenText = await page.addStyleTag({
        content: "[data-contrast-region] * { color: transparent !important; text-decoration: none !important; }",
      });
      const clip = await element.evaluate(el => {
        const text = [...el.childNodes].find(node =>
          node.nodeType === Node.TEXT_NODE && node.textContent.trim().length > 0,
        );
        const range = document.createRange();
        range.selectNodeContents(text ?? el);
        const { top, left, width, height } = range.getBoundingClientRect();
        return { x: left + scrollX, y: top + scrollY, width, height };
      });
      const png = await page.screenshot({ clip, animations: "disabled" });
      await hiddenText.evaluate(el => el.remove());
      await region.evaluate(el => delete el.dataset.contrastRegion);
      const { data, info } = await sharp(png).removeAlpha().raw().toBuffer({ resolveWithObject: true });
      let min = Infinity;
      for (let index = 0; index < data.length; index += info.channels) {
        min = Math.min(min, ratio(foreground, [...data.subarray(index, index + 3)]));
      }
      console.log(width, path, selector, min.toFixed(2), threshold);
    }
    await context.close();
  }
} finally {
  await browser.close();
}
