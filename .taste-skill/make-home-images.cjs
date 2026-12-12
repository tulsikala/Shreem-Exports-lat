const sharp = require("sharp")
const fs = require("fs")
const path = require("path")

const ROOT = "F:/shreem exports/public"
const OUT = path.join(ROOT, "img")
fs.mkdirSync(OUT, { recursive: true })

// [key, source relative or prefix lookup, target aspect (w/h) of the tightest frame, widths]
const jobs = [
  ["hero-rice", "products/Rice_for_global_markets_202605251847.jpeg", 1.279, [640, 1280]],
  ["quote-ship", "hero/water_ways.webp", 1.279, [640, 1280]],
  ["about-cotton", "products/Pile_of_raw_cotton_202605251838.jpeg", 0.93, [640, 1280]],
  ["process-packaging", "products/packaging-products.jpeg", 0.689, [640]],
  ["catalogue-agri", "products/SHREEM_EXPORTS_agricultural_prod", 1.627, [640, 1280]],
  ["catalogue-minerals", "products/Brown_granite_surface_texture_202605251821.jpeg", 1.627, [640, 1280]],
  ["catalogue-engineering", "products/Engineering_&_Machinary_Goods_202605261139.jpeg", 1.627, [640, 1280]],
  ["catalogue-other", "products/Other_export_items_202605261129.jpeg", 1.627, [640, 1280]],
  ["catalogue-pharma", "products/Pharmaceutical_Medical_Products_", 1.627, [640, 1280]],
]

function resolve(rel) {
  const direct = path.join(ROOT, rel)
  if (fs.existsSync(direct)) return direct
  const dir = path.join(ROOT, path.dirname(rel))
  const base = path.basename(rel)
  const hit = fs.readdirSync(dir).find((f) => f.startsWith(base))
  if (!hit) throw new Error("missing source: " + rel)
  return path.join(dir, hit)
}

async function run() {
  for (const [key, rel, aspect, widths] of jobs) {
    const src = resolve(rel)
    const buf = await sharp(src).rotate().toBuffer()
    const meta = await sharp(buf).metadata()
    const W = meta.width, H = meta.height
    let cw, ch, left, top
    if (W / H > aspect) { cw = Math.round(H * aspect); ch = H; left = Math.round((W - cw) / 2); top = 0 }
    else { cw = W; ch = Math.round(W / aspect); left = 0; top = Math.round((H - ch) / 2) }
    const cropped = sharp(buf).extract({ left, top, width: cw, height: ch })
    for (const w of widths) {
      const h = Math.round((w * ch) / cw)
      const dest = path.join(OUT, `${key}-${w}.webp`)
      await sharp(buf).extract({ left, top, width: cw, height: ch }).resize({ width: w, height: h }).webp({ quality: 76 }).toFile(dest)
      console.log(`${key}-${w}.webp  ${w}x${h}  ${Math.round(fs.statSync(dest).size / 1024)}KB  (crop ${cw}x${ch} of ${W}x${H})`)
    }
  }
}
run().catch((e) => { console.error(e); process.exit(1) })
