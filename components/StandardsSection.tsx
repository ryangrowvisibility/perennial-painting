export default function StandardsSection() {
  return (
    <section
      className="bg-[#1a1208] text-[#faf7f2] py-24 lg:py-32"
      aria-labelledby="standards-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-xs font-semibold text-[#b0a080] uppercase tracking-widest mb-4">
              The Perennial Standard
            </div>
            <h2
              id="standards-heading"
              className="text-5xl lg:text-6xl text-[#faf7f2] leading-tight mb-8"
              style={{ fontFamily: "var(--font-source-serif)" }}
            >
              Craftsmanship you can{" "}
              <em className="italic font-light text-[oklch(0.68_0.10_50)]">see.</em>
            </h2>
            <div className="space-y-5 text-[#faf7f2]/70 text-base leading-relaxed">
              <p>
                The word &ldquo;perennial&rdquo; means lasting, returning,
                enduring. It&apos;s not just a business name — it&apos;s a
                commitment. A paint job by Cody is meant to last. Not just
                through the season, but through years of real use.
              </p>
              <p>
                That means surface preparation that doesn&apos;t get skipped
                when the client isn&apos;t watching. It means using quality
                materials that hold up to Hamilton winters. It means taking
                the time to mask, tape, and cut in properly — even when a
                faster approach would &ldquo;probably look fine.&rdquo;
              </p>
              <p>
                Cody&apos;s reviews consistently mention his communication —
                not just the final product. He&apos;s the painter who shows
                up when he says he will, tells you what&apos;s happening and
                why, and doesn&apos;t disappear between stages. That
                combination of craft and professionalism is what &ldquo;many
                years in the industry&rdquo; actually looks like.
              </p>
            </div>
          </div>

          {/* Standards points */}
          <div className="space-y-4">
            {[
              {
                title: "Detailed from day one",
                desc: "Preparation is where most painters cut corners. Cody doesn't — every surface is assessed, cleaned, and primed correctly before colour goes on.",
              },
              {
                title: "Clear communication, always",
                desc: "You'll know what's happening at every stage. Cody tells you what's needed, what it will cost, and when it will be done — and then delivers on that.",
              },
              {
                title: "Rapid growth, proven track record",
                desc: "Eight 5-star reviews, all within the last two months. Perennial Painting is a business being built on results, not reputation borrowed from years past.",
              },
              {
                title: "Interior & exterior experience",
                desc: "Different surfaces, materials, and conditions require different approaches. Cody brings the right knowledge to both interior detail work and exterior durability challenges.",
              },
            ].map((point) => (
              <div
                key={point.title}
                className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/8 transition-colors duration-300"
              >
                <h3
                  className="font-bold text-[#faf7f2] text-sm mb-1.5"
                  style={{ fontFamily: "var(--font-source-serif)" }}
                >
                  {point.title}
                </h3>
                <p className="text-[#faf7f2]/60 text-sm leading-relaxed">{point.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
