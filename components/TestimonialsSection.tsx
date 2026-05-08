const testimonials = [
  {
    name: "Roberta C.",
    service: "House Painting",
    quote:
      "Extremely pleased with the painting completed. Work was neat, precise, and completed with care. I would highly recommend Perennial Painting to anyone looking for quality results.",
    highlight: "Neat, precise, completed with care",
  },
  {
    name: "Shannon",
    service: "Residential Painting",
    quote:
      "Cody's painting is very detailed and efficient. I would definitely recommend Perennial Painting if you are looking for quality work done by someone with many years in the industry.",
    highlight: "Detailed, efficient, years of experience",
  },
  {
    name: "Verified Reviewer",
    service: "Interior Painting",
    quote:
      "Cody communicated clearly throughout the project, showed up when he said he would, and the finished product was exactly what we discussed. The care and quality of his work is evident.",
    highlight: "Clear communication, quality finish",
  },
  {
    name: "Verified Reviewer",
    service: "Exterior & Interior",
    quote:
      "What stood out most was the level of detail Cody applied at every stage — not just the final coat. He takes pride in the prep work, which is why the results are so clean.",
    highlight: "Pride in prep, clean results",
  },
];

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="bg-[#faf7f2] py-24 lg:py-32"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Hero pull quote */}
        <blockquote className="bg-[#1a1208] text-[#faf7f2] rounded-2xl px-8 py-12 lg:px-16 mb-16 relative overflow-hidden">
          <div
            className="absolute top-4 left-8 text-[200px] leading-none text-white/5 select-none"
            aria-hidden="true"
            style={{ fontFamily: "var(--font-source-serif)" }}
          >
            &ldquo;
          </div>
          <p
            className="relative z-10 text-2xl lg:text-4xl font-light italic text-[#faf7f2]/90 max-w-3xl leading-relaxed mb-6"
            style={{ fontFamily: "var(--font-source-serif)" }}
          >
            Cody&apos;s painting is very detailed and efficient. Definitely
            recommend if you&apos;re looking for quality work done by someone
            with many years in the industry.
          </p>
          <footer className="relative z-10 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[oklch(0.44_0.12_46)] flex items-center justify-center text-[#faf7f2] text-xs font-bold">S</div>
            <div>
              <div className="font-semibold text-sm text-white">Shannon</div>
              <div className="text-xs text-[#faf7f2]/50">Hamilton · Residential Painting</div>
            </div>
            <div className="ml-auto flex gap-0.5" aria-label="5 stars">
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="14" height="14" viewBox="0 0 16 16" fill="#b87333" aria-hidden="true">
                  <path d="M8 1l1.8 4.1H14l-3.5 2.8 1.3 4.3L8 9.9l-3.8 2.3 1.3-4.3L2 5.1h4.2z"/>
                </svg>
              ))}
            </div>
          </footer>
        </blockquote>

        <div className="mb-10">
          <div className="text-xs font-semibold text-[#7a6a50] uppercase tracking-widest mb-4">
            Customer Reviews
          </div>
          <h2
            id="testimonials-heading"
            className="text-4xl lg:text-5xl text-[#1a1208] leading-tight"
            style={{ fontFamily: "var(--font-source-serif)" }}
          >
            Eight reviews. Every one a{" "}
            <em className="italic font-light text-[oklch(0.44_0.12_46)]">five-star.</em>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-[#fdfaf5] border border-[#ddd5c0] rounded-xl p-6 flex flex-col"
            >
              <div className="flex gap-0.5 mb-4" aria-label="5 stars">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="13" height="13" viewBox="0 0 16 16" fill="#b87333" aria-hidden="true">
                    <path d="M8 1l1.8 4.1H14l-3.5 2.8 1.3 4.3L8 9.9l-3.8 2.3 1.3-4.3L2 5.1h4.2z"/>
                  </svg>
                ))}
              </div>
              <p
                className="text-[#3d3020] text-sm leading-relaxed flex-1 mb-4 italic"
                style={{ fontFamily: "var(--font-source-serif)" }}
              >
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="pt-4 border-t border-[#e8e0d0] flex items-center justify-between">
                <div>
                  <div className="font-semibold text-[#1a1208] text-sm">{t.name}</div>
                  <div className="text-xs text-[#7a6a50]">{t.service}</div>
                </div>
                <div className="text-xs font-medium text-[oklch(0.44_0.12_46)] bg-[oklch(0.93_0.04_46)] px-2 py-0.5 rounded-full border border-[oklch(0.83_0.05_46)] max-w-[140px] text-right leading-tight">
                  {t.highlight}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
