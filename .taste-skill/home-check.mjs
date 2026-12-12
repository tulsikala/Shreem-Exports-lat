export default async function run(page) {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" })
  await page.evaluate(() => new Promise((r) => {
    const t = () => (document.documentElement.dataset.momentsReady ? r(1) : setTimeout(t, 100))
    t()
  }))
  const H = await page.evaluate(() => document.body.scrollHeight)
  for (let y = 0; y < H; y += 700) {
    await page.evaluate((y) => scrollTo(0, y), y)
    await page.waitForTimeout(120)
  }
  await page.waitForTimeout(800)
  await page.evaluate(() => scrollTo(0, 0))
  await page.waitForTimeout(400)
  const out = await page.evaluate(() => {
    const r = (el) => { const b = el.getBoundingClientRect(); return { t: Math.round(b.top + scrollY), l: Math.round(b.left), w: Math.round(b.width), h: Math.round(b.height) } }
    const secs = [...document.querySelectorAll("main > section")].map((s) => ({ cls: s.className.slice(0, 30), ...r(s) }))
    const footer = r(document.querySelector("footer"))
    const imgs = [...document.querySelectorAll("main img")].map((i) => ({ src: i.currentSrc.split("/").pop(), ok: i.complete && i.naturalWidth > 0, cw: Math.round(i.getBoundingClientRect().width), nw: i.naturalWidth }))
    const mo = document.querySelector("[data-moment]")
    const h2s = [...document.querySelectorAll("main h2")].map((h) => ({ txt: h.textContent.trim().slice(0, 32), ...r(h) }))
    const h1 = r(document.querySelector("h1"))
    const links = [...document.querySelectorAll("header a, header button")].map((a) => ({ txt: (a.textContent || a.getAttribute("aria-label") || "").trim().slice(0, 20), ...r(a) }))
    return { bodyW: document.body.scrollWidth, docH: document.body.scrollHeight, secs, footer, imgs, moment: mo && { cls: mo.className, mounted: mo.hasAttribute("data-moment-mounted"), still: mo.dataset.momentStill || null, ...r(mo) }, h2s, h1, links }
  })
  await page.screenshot({ path: "F:/shreem exports/.taste-skill/home-1440-full.png", fullPage: true })
  return out
}
