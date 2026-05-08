const services = [
  {
    title: "Interior Painting",
    description:
      "Cody's interior work is defined by discipline: proper surface preparation, clean cut-in lines, even coverage, and a finish that holds up. He works methodically through each room, protecting floors and trim, and leaves no evidence of the process behind — only the result.",
    tags: ["Walls", "Ceilings", "Trim & Doors", "Accent Walls"],
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M8 20h6M11 16v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M6 9h10M6 12h6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "Exterior Painting",
    description:
      "Exterior painting requires more than a brush and a ladder. Cody assesses the surface, prepares it properly — cleaning, priming, filling gaps — and applies paint that will withstand Hamilton and Burlington winters. The result looks sharp and lasts.",
    tags: ["Siding", "Trim", "Decks", "Fascia & Soffits"],
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M11 2L3 9v11h5v-5h6v5h5V9L11 2z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Residential Painting",
    description:
      "Full residential painting engagements — rooms, floors, exterior surfaces, garages — handled start to finish. Cody manages the scope, communicates clearly throughout, and delivers a home that looks professionally painted because it was.",
    tags: ["Single Rooms", "Whole Home", "Seasonal Touch-up", "Pre-sale Prep"],
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M4 11V20h14V11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M2 11L11 3l9 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="9" y="15" width="4" height="5" rx="0.5" stroke="currentColor" strokeWidth="1.4"/>
      </svg>
    ),
  },
  {
    title: "Detailed Finish Work",
    description:
      "This is where Cody earns his reputation. Finish work — trim, moulding, cabinetry edges, fine detail lines — is where cutting corners is most visible. He doesn't. Every line is intentional, every edge clean, every colour meeting precisely where it should.",
    tags: ["Trim & Moulding", "Cabinetry Edges", "Detail Lines", "Fine Finishing"],
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M16 4l2 2-10 10-3 1 1-3L16 4z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14 6l2 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-[#faf7f2] py-24 lg:py-32"
      aria-labelledby="services-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-end mb-16">
          <div>
            <div className="text-xs font-semibold text-[#7a6a50] uppercase tracking-widest mb-4">
              Services
            </div>
            <h2
              id="services-heading"
              className="text-5xl lg:text-6xl text-[#1a1208] leading-tight"
              style={{ fontFamily: "var(--font-source-serif)" }}
            >
              Painting done with{" "}
              <em className="italic font-light text-[oklch(0.44_0.12_46)]">
                uncommon precision.
              </em>
            </h2>
          </div>
          <p className="text-[#7a6a50] text-lg leading-relaxed">
            Interior, exterior, and detailed finish work for residential
            properties in Hamilton and Burlington. Each project benefits from
            Cody&apos;s many years of experience — not just the result, but
            the process that gets you there.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="group bg-[#fdfaf5] border border-[#ddd5c0] rounded-2xl p-7 hover:border-[oklch(0.55_0.13_46)] hover:shadow-md transition-all duration-300"
            >
              <div className="w-10 h-10 bg-[oklch(0.93_0.04_46)] rounded-xl flex items-center justify-center text-[oklch(0.44_0.12_46)] mb-4 group-hover:bg-[oklch(0.44_0.12_46)] group-hover:text-[#faf7f2] transition-colors duration-300">
                {s.icon}
              </div>
              <h3
                className="text-lg font-bold text-[#1a1208] mb-3"
                style={{ fontFamily: "var(--font-source-serif)" }}
              >
                {s.title}
              </h3>
              <p className="text-[#7a6a50] text-sm leading-relaxed mb-4">{s.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {s.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-0.5 bg-[#f0ebe0] border border-[#ddd5c0] rounded-full text-[#3d3020]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
