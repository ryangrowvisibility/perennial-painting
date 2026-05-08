import Image from "next/image";

export default function HeroSplit() {
  return (
    <section
      className="min-h-[100dvh] bg-[#faf7f2] pt-16"
      aria-labelledby="hero-heading"
    >
      <div className="grid lg:grid-cols-2 min-h-[calc(100dvh-4rem)]">
        {/* Left: editorial text */}
        <div className="flex flex-col justify-center px-8 lg:px-16 xl:px-20 py-16 lg:py-24">
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#7a6a50] uppercase tracking-widest mb-8 border border-[#ddd5c0] px-3 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[oklch(0.55_0.13_46)]" />
              Hamilton &amp; Burlington, Ontario
            </div>
          </div>

          <h1
            id="hero-heading"
            className="animate-fade-up delay-100"
            style={{ fontFamily: "var(--font-source-serif)" }}
          >
            <span className="block text-6xl lg:text-7xl xl:text-8xl font-bold text-[#1a1208] leading-tight">
              Years of
            </span>
            <span className="block text-6xl lg:text-7xl xl:text-8xl font-light italic text-[oklch(0.44_0.12_46)] leading-tight">
              experience
            </span>
            <span className="block text-6xl lg:text-7xl xl:text-8xl font-bold text-[#1a1208] leading-tight">
              in every detail.
            </span>
          </h1>

          <p className="animate-fade-up delay-200 mt-8 text-lg text-[#7a6a50] leading-relaxed max-w-md">
            Cody brings years of industry practice to every paint project in
            Hamilton and Burlington — interior and exterior work completed
            with precision, care, and strong communication from start to
            finish.
          </p>

          <div className="animate-fade-up delay-300 flex flex-col sm:flex-row gap-3 mt-10">
            <a
              href="tel:9057302726"
              className="flex items-center justify-center gap-2 bg-[#1a1208] text-[#faf7f2] font-semibold px-6 py-3.5 rounded-full hover:bg-[#3d3020] transition-all duration-200 active:scale-[0.97] text-base"
              aria-label="Call Cody at 905-730-2726"
            >
              <svg width="16" height="16" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2 1h3l1.5 3.5-1.5 1a8 8 0 004.5 4.5l1-1.5L14 10v3a1 1 0 01-1 1C5.163 14 0 8.837 0 2a1 1 0 011-1h1z" fill="currentColor"/>
              </svg>
              Call Cody: 905-730-2726
            </a>
            <a
              href="#services"
              className="flex items-center justify-center border-2 border-[#1a1208] text-[#1a1208] font-semibold px-6 py-3.5 rounded-full hover:bg-[#f0ebe0] transition-all duration-200 active:scale-[0.97] text-base"
            >
              View Services
            </a>
          </div>

          {/* Stats row */}
          <div className="animate-fade-up delay-400 flex gap-8 mt-12 pt-8 border-t border-[#ddd5c0]">
            <div>
              <div
                className="text-3xl font-bold text-[#1a1208]"
                style={{ fontFamily: "var(--font-source-serif)" }}
              >
                5.0
              </div>
              <div className="text-xs text-[#7a6a50] mt-0.5">Star rating</div>
            </div>
            <div className="w-px bg-[#ddd5c0]" />
            <div>
              <div
                className="text-3xl font-bold text-[#1a1208]"
                style={{ fontFamily: "var(--font-source-serif)" }}
              >
                8
              </div>
              <div className="text-xs text-[#7a6a50] mt-0.5">Google reviews</div>
            </div>
            <div className="w-px bg-[#ddd5c0]" />
            <div>
              <div
                className="text-3xl font-bold text-[#1a1208]"
                style={{ fontFamily: "var(--font-source-serif)" }}
              >
                100%
              </div>
              <div className="text-xs text-[#7a6a50] mt-0.5">5-star reviews</div>
            </div>
          </div>
        </div>

        {/* Right: photo */}
        <div className="relative hidden lg:block">
          <div className="absolute inset-0 bg-[#f0ebe0]">
            <Image
              src="/images/photo1.jpg"
              alt="Perennial Painting — Cody's residential painting work in Hamilton"
              fill
              className="object-cover"
              priority
              sizes="50vw"
            />
            {/* Gradient overlay on left edge to blend with content */}
            <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#faf7f2] to-transparent" />
          </div>
          {/* Floating credential badge */}
          <div className="absolute bottom-8 left-8 bg-[#faf7f2] border border-[#ddd5c0] rounded-xl px-5 py-4 shadow-lg">
            <div className="flex gap-0.5 mb-1" aria-label="5 stars">
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="14" height="14" viewBox="0 0 16 16" fill="#b87333" aria-hidden="true">
                  <path d="M8 1l1.8 4.1H14l-3.5 2.8 1.3 4.3L8 9.9l-3.8 2.3 1.3-4.3L2 5.1h4.2z"/>
                </svg>
              ))}
            </div>
            <div
              className="font-bold text-[#1a1208] text-sm"
              style={{ fontFamily: "var(--font-source-serif)" }}
            >
              All 8 reviews, 5 stars
            </div>
            <div className="text-xs text-[#7a6a50]">All within the last 2 months</div>
          </div>
        </div>
      </div>

      {/* Mobile photo */}
      <div className="lg:hidden relative mx-6 rounded-2xl overflow-hidden" style={{ height: "280px" }}>
        <Image
          src="/images/photo1.jpg"
          alt="Perennial Painting — Cody's residential painting work in Hamilton"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </div>
    </section>
  );
}
