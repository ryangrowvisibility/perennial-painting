import Image from "next/image";

export default function GallerySection() {
  return (
    <section
      className="bg-[#f0ebe0] py-16"
      aria-labelledby="gallery-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h2
          id="gallery-heading"
          className="sr-only"
        >
          Work Gallery
        </h2>
        <div className="grid grid-cols-2 gap-4 lg:gap-6">
          {/* Photo 1 — large */}
          <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: "4/3" }}>
            <Image
              src="/images/photo1.jpg"
              alt="Perennial Painting — completed interior residential painting project in Hamilton"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 50vw, 33vw"
            />
          </div>
          {/* Photo 2 — secondary */}
          <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: "4/3" }}>
            <Image
              src="/images/photo2.jpg"
              alt="Perennial Painting — exterior and interior painting by Cody in Hamilton area"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 50vw, 33vw"
            />
            {/* Caption overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1a1208]/80 to-transparent px-5 py-4">
              <div
                className="text-white text-sm font-medium"
                style={{ fontFamily: "var(--font-source-serif)" }}
              >
                Perennial Painting
              </div>
              <div className="text-white/70 text-xs">Hamilton &amp; Burlington</div>
            </div>
          </div>
        </div>
        <p className="text-center text-[#7a6a50] text-sm mt-4">
          Work by Cody — Hamilton &amp; Burlington area residential painting
        </p>
      </div>
    </section>
  );
}
