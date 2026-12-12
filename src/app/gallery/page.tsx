import Image from "next/image"
import PageBreadcrumb from "@/components/shared/PageBreadcrumb"

const galleryImages = [
  { src: "/products/Turmeric_for_export_requirements_202605251852.jpeg", alt: "Turmeric for export" },
  { src: "/products/premium-pomegranates.jpeg", alt: "Premium pomegranates" },
  { src: "/products/green-cardamom.jpeg", alt: "Green cardamom" },
  { src: "/products/premium-cashew-nuts-w180.jpeg", alt: "Premium cashew nuts" },
  { src: "/products/Rice_for_global_markets_202605251847.jpeg", alt: "Export rice" },
  { src: "/products/Maize_for_food_processing_202605251848.jpeg", alt: "Maize" },
  { src: "/products/Sorghum_grain_for_export_202605251855.jpeg", alt: "Sorghum grain" },
  { src: "/products/Red_Chilli_dried_for_color_202605251843.jpeg", alt: "Red chilli" },
  { src: "/products/Spice_Powder_Shreem_exports_202605251842.jpeg", alt: "Spice powder" },
  { src: "/products/Cotton_Yarn_Shreem_Exports_202605251850.jpeg", alt: "Cotton yarn" },
  { src: "/products/Pile_of_raw_cotton_202605251838.jpeg", alt: "Raw cotton" },
  { src: "/products/packaging-products.jpeg", alt: "Packaging products" },
  { src: "/products/Engineering_&_Machinary_Goods_202605261139.jpeg", alt: "Engineering goods" },
  { src: "/products/Brown_granite_surface_texture_202605251821.jpeg", alt: "Brown granite" },
  { src: "/products/Honey_export_quality_assurance_202605261111.jpeg", alt: "Honey" },
  { src: "/products/Tea_and_coffee_products_202605261125.jpeg", alt: "Tea and coffee" },
  { src: "/products/textiles-fabrics.webp", alt: "Textiles and fabrics" },
  { src: "/products/handicrafts-artisan-goods.webp", alt: "Handicrafts" },
]

export const metadata = {
  title: "Gallery",
  description:
    "Goods from Shreem Exports’ five export lines — cotton, rice, spices, minerals and engineering goods — photographed before packing.",
}

export default function GalleryPage() {
  return (
    <>
      <PageBreadcrumb />
      <header className="border-b border-line">
        <div className="mx-auto max-w-[1440px] px-6 pb-12 pt-6 lg:px-12 lg:pb-16">
          <h1 className="max-w-[18ch] font-display text-[clamp(2.5rem,5vw,4rem)] leading-[1.04] text-ink">
            Gallery.
          </h1>
          <p className="mt-6 max-w-[56ch] text-[16px] leading-relaxed text-ink-soft">
            Goods from the five export lines, before packing.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((image) => (
            <figure key={image.src}>
              <div className="relative aspect-[4/3] overflow-hidden border border-line">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2 text-[13px] text-ink-soft text-center">
                {image.alt}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </>
  )
}
