import NavBar from "@/components/NavBar";
import HeroSplit from "@/components/HeroSplit";
import StarStrip from "@/components/StarStrip";
import GallerySection from "@/components/GallerySection";
import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import StandardsSection from "@/components/StandardsSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import FooterSection from "@/components/FooterSection";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Perennial Painting",
            description:
              "Residential interior and exterior painting in Hamilton and Burlington. Cody delivers meticulous, detail-first results with years of industry experience.",
            telephone: "905-730-2726",
            url: "https://perennial-painting.vercel.app",
            areaServed: ["Hamilton", "Burlington"],
            openingHours: "Mo-Fr 09:00-17:00",
            priceRange: "$$",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "5.0",
              reviewCount: "8",
              bestRating: "5",
            },
          }),
        }}
      />
      <NavBar />
      <main>
        <HeroSplit />
        <StarStrip />
        <GallerySection />
        <ServicesSection />
        <ProcessSection />
        <TestimonialsSection />
        <StandardsSection />
        <FAQSection />
        <ContactSection />
      </main>
      <FooterSection />
    </>
  );
}
