import fs from "node:fs/promises";
await fs.mkdir("tmp", { recursive: true });
import { preview } from 'vite';
const server = process.env.BASE_URL ? null : await preview({preview:{host:'127.0.0.1',port:5174,strictPort:true}});
const BASE_URL = process.env.BASE_URL || "http://127.0.0.1:5174";
import { chromium } from "playwright";
const browser = await chromium.launch({
  channel:
    process.env.BROWSER_CHANNEL === "chromium"
      ? undefined
      : process.env.BROWSER_CHANNEL || "msedge",
  headless: true,
  args: ["--enable-unsafe-swiftshader"],
});
const page = await browser.newPage({
  viewport: { width: 600, height: 420 },
  reducedMotion: "no-preference",
});
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on('pageerror', e => console.error(e.stack?.slice(0,500)));
page.on('response', r => { if (r.status() >= 400 && r.url().startsWith(BASE_URL)) errors.push(r.url()); });
page.setDefaultTimeout(90000);
const button = name => page.getByRole('button',{ name, exact:true });
async function capture(name) {
  await page.locator('canvas').first().waitFor();
  await page.screenshot({path:'tmp/radman-'+name+'.png'});
  console.log(name, page.url(), errors);
}
try {
  await page.goto(BASE_URL);
  await page.locator('#sr-main-nav').waitFor({state:'attached'});
  await page.waitForTimeout(2200);
  await capture('entrance');
  await page.mouse.click(275,235);
  await button('Toggle menu').waitFor();
  await capture('corridor');
  for (const room of ['About','Gallery','Studio','Contact']) {
    await button('Toggle menu').click();
    await button('Teleport to '+room+' room').click();
    await page.waitForURL(BASE_URL+'/'+room.toLowerCase());
    await page.waitForTimeout(3500);
    await capture(room);
  }
  await page.mouse.click(296,296);
  await page.waitForTimeout(4000);
  await capture('paper');
  await button('Back to corridor').click();
  await page.waitForURL(BASE_URL+'/');
  await capture('return');
  if(errors.length) throw new Error(errors.join(', '));
} finally { await browser.close(); server?.httpServer.close(); }
