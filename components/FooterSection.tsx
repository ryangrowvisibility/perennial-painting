export default function FooterSection() {
  return (
    <footer className="bg-[#1a1208] text-[#faf7f2] py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div
              className="text-xl font-bold mb-0.5"
              style={{ fontFamily: "var(--font-source-serif)" }}
            >
              Perennial Painting
            </div>
            <div className="text-sm text-[#faf7f2]/40">Hamilton &amp; Burlington, Ontario</div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 text-sm text-[#faf7f2]/50">
            <a href="#services" className="hover:text-[#faf7f2] transition-colors">Services</a>
            <a href="#process" className="hover:text-[#faf7f2] transition-colors">Process</a>
            <a href="#testimonials" className="hover:text-[#faf7f2] transition-colors">Reviews</a>
            <a href="#faq" className="hover:text-[#faf7f2] transition-colors">FAQ</a>
          </div>

          <a
            href="tel:9057302726"
            className="text-[oklch(0.68_0.10_50)] font-semibold hover:text-[oklch(0.75_0.10_50)] transition-colors"
            aria-label="Call Perennial Painting"
          >
            905-730-2726
          </a>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 text-xs text-[#faf7f2]/30 text-center">
          &copy; {new Date().getFullYear()} Perennial Painting. Hamilton, Ontario.
        </div>
      </div>
    </footer>
  );
}
