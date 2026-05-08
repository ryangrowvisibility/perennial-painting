import Image from "next/image";

const steps = [
  {
    num: "01",
    title: "Initial Consultation",
    description:
      "Call Cody to discuss what you need. He'll ask about the surfaces, scope, and your timeline — and give you an honest sense of what the project involves before committing to anything.",
  },
  {
    num: "02",
    title: "On-Site Assessment & Quote",
    description:
      "Cody visits in person to assess the surfaces, note any prep work required, and measure the scope properly. You get a clear quote — no ballpark figures, no surprises.",
  },
  {
    num: "03",
    title: "Surface Preparation",
    description:
      "Preparation is the foundation of a lasting paint job. Cody cleans, fills, sands, and primes where needed before a single coat of colour touches the surface. This is where quality starts.",
  },
  {
    num: "04",
    title: "Detailed Application",
    description:
      "Each coat is applied carefully, with attention to edges, transitions, and consistency of coverage. Cody doesn't rush the dry time between coats. The finish reflects that.",
  },
  {
    num: "05",
    title: "Inspection & Walkthrough",
    description:
      "Before Cody considers a project complete, he reviews every surface with you. If anything needs touching up, it gets done. You sign off when you're satisfied, not when it's convenient for him.",
  },
];

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="bg-[#f0ebe0] py-24 lg:py-32"
      aria-labelledby="process-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left sticky column */}
          <div className="lg:sticky lg:top-24">
            <div className="text-xs font-semibold text-[#7a6a50] uppercase tracking-widest mb-4">
              How Cody Works
            </div>
            <h2
              id="process-heading"
              className="text-5xl lg:text-6xl text-[#1a1208] leading-tight mb-8"
              style={{ fontFamily: "var(--font-source-serif)" }}
            >
              A process built on{" "}
              <em className="italic font-light text-[oklch(0.44_0.12_46)]">
                preparation.
              </em>
            </h2>
            <p className="text-[#7a6a50] text-base leading-relaxed mb-8">
              Most painting problems — peeling, uneven coverage, visible
              lap lines — trace back to skipped prep. Cody doesn&apos;t skip
              it. Every project follows a consistent process because the
              result depends on it.
            </p>

            {/* Photo */}
            <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: "4/3" }}>
              <Image
                src="/images/photo2.jpg"
                alt="Perennial Painting — precision painting detail work"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Right steps */}
          <div className="space-y-0">
            {steps.map((step, i) => (
              <div key={step.num} className="flex gap-6 pb-10 relative">
                {i < steps.length - 1 && (
                  <div className="absolute left-5 top-12 bottom-0 w-px bg-[#ddd5c0]" aria-hidden="true" />
                )}
                <div className="flex-shrink-0 w-10 h-10 bg-[#1a1208] rounded-full flex items-center justify-center text-[#faf7f2] text-xs font-bold relative z-10">
                  {i + 1}
                </div>
                <div className="pt-1">
                  <div className="text-xs font-medium text-[#b0a080] uppercase tracking-widest mb-1">
                    Step {step.num}
                  </div>
                  <h3
                    className="text-base font-bold text-[#1a1208] mb-2"
                    style={{ fontFamily: "var(--font-source-serif)" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-[#7a6a50] text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
