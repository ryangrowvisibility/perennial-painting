export default function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-[#faf7f2] py-24 lg:py-32"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-xs font-semibold text-[#7a6a50] uppercase tracking-widest mb-4">
              Get in Touch
            </div>
            <h2
              id="contact-heading"
              className="text-5xl lg:text-6xl text-[#1a1208] leading-tight mb-8"
              style={{ fontFamily: "var(--font-source-serif)" }}
            >
              Ready to start?{" "}
              <em className="italic font-light text-[oklch(0.44_0.12_46)]">
                Call Cody.
              </em>
            </h2>

            <a
              href="tel:9057302726"
              className="group block mb-4"
              aria-label="Call Perennial Painting at 905-730-2726"
            >
              <div className="bg-[#1a1208] text-[#faf7f2] rounded-2xl px-8 py-6 inline-flex items-center gap-4 hover:bg-[#3d3020] transition-all duration-300 active:scale-[0.97]">
                <div className="w-12 h-12 bg-[oklch(0.44_0.12_46)] rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg width="22" height="22" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M2 1h3l1.5 3.5-1.5 1a8 8 0 004.5 4.5l1-1.5L14 10v3a1 1 0 01-1 1C5.163 14 0 8.837 0 2a1 1 0 011-1h1z" fill="white"/>
                  </svg>
                </div>
                <div>
                  <div className="text-[#faf7f2]/50 text-xs uppercase tracking-widest mb-0.5">Call or Text</div>
                  <div
                    className="text-2xl font-bold text-[#faf7f2] tracking-tight"
                    style={{ fontFamily: "var(--font-source-serif)" }}
                  >
                    905-730-2726
                  </div>
                </div>
                <svg
                  className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="M4 10h12M10 4l6 6-6 6" stroke="#b87333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </a>

            <p className="text-sm text-[#b0a080]">
              Free estimate — Cody visits in person and provides a clear quote.
            </p>
          </div>

          <div className="space-y-4">
            <div className="bg-[#fdfaf5] border border-[#ddd5c0] rounded-xl p-5">
              <div className="text-xs font-semibold text-[#7a6a50] uppercase tracking-widest mb-2">Hours</div>
              <div className="text-sm text-[#3d3020]">
                <div className="flex justify-between py-1 border-b border-[#ede5d5]">
                  <span className="text-[#7a6a50]">Monday – Friday</span>
                  <span className="font-medium">Closes 5:00 PM</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-[#7a6a50]">Weekends</span>
                  <span className="font-medium">By arrangement</span>
                </div>
              </div>
            </div>

            <div className="bg-[#fdfaf5] border border-[#ddd5c0] rounded-xl p-5">
              <div className="text-xs font-semibold text-[#7a6a50] uppercase tracking-widest mb-2">Service Area</div>
              <p className="text-sm text-[#3d3020]">Hamilton and Burlington, Ontario.</p>
            </div>

            <div className="bg-[oklch(0.93_0.04_46)] border border-[oklch(0.83_0.05_46)] rounded-xl p-5">
              <div className="text-xs font-semibold text-[oklch(0.44_0.12_46)] uppercase tracking-widest mb-2">Why Perennial?</div>
              <p className="text-sm text-[#3d3020] leading-relaxed">
                All 8 reviews are 5 stars — and all were left within the last
                two months. That&apos;s not a legacy reputation. It&apos;s an
                active track record, being built right now.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
