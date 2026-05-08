export default function StarStrip() {
  return (
    <section
      className="bg-[#1a1208] text-[#faf7f2] py-4"
      aria-label="Rating summary"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
        <div className="flex items-center gap-2">
          <div className="flex gap-0.5" aria-label="5 out of 5 stars">
            {[...Array(5)].map((_, i) => (
              <svg key={i} width="16" height="16" viewBox="0 0 16 16" fill="#b87333" aria-hidden="true">
                <path d="M8 1l1.8 4.1H14l-3.5 2.8 1.3 4.3L8 9.9l-3.8 2.3 1.3-4.3L2 5.1h4.2z"/>
              </svg>
            ))}
          </div>
          <span className="font-semibold text-sm text-[#faf7f2]">5.0</span>
        </div>
        <span className="hidden sm:block text-[#faf7f2]/30">|</span>
        <span className="text-sm text-[#faf7f2]/80 font-medium">8 verified Google reviews</span>
        <span className="hidden sm:block text-[#faf7f2]/30">|</span>
        <span className="text-sm text-[#faf7f2]/80 font-medium">All reviews within 2 months</span>
        <span className="hidden sm:block text-[#faf7f2]/30">|</span>
        <span className="text-sm text-[#faf7f2]/80 font-medium">Hamilton &amp; Burlington</span>
      </div>
    </section>
  );
}
