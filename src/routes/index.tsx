import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { Why } from "@/components/site/Why";
import { Work } from "@/components/site/Work";
import { ServiceArea } from "@/components/site/ServiceArea";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { StickyCallBar } from "@/components/site/StickyCallBar";

const TITLE = "Excavation & Grading Contractor in Albion, NY | Laser Grade";
const DESCRIPTION =
  "Laser Grade: grading, excavation and sitework contractor in Albion, NY. Specializing in new water line installation, water meters, inspections and restorations across Western New York.";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://laser-grade.veskodev.workers.dev/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://laser-grade.veskodev.workers.dev/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "@id": "https://laser-grade.veskodev.workers.dev/#business",
          name: "Laser Grade",
          description:
            "Grading, excavation and sitework contractor specializing in new water line installation.",
          telephone: "+1-585-402-2263",
          email: "LaserGradeCo@gmail.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "12607 West County House Rd",
            addressLocality: "Albion",
            addressRegion: "NY",
            postalCode: "14411",
            addressCountry: "US",
          },
          areaServed: [
            { "@type": "AdministrativeArea", name: "Orleans County, NY" },
            { "@type": "AdministrativeArea", name: "Western New York" },
            { "@type": "City", name: "Rochester" },
          ],
          founder: { "@type": "Person", name: "Jason Pilon" },
          knowsAbout: [
            "New water line installation",
            "Excavation",
            "Grading and sitework",
            "Water meters",
            "Inspections",
            "Restorations",
          ],
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        <Hero />
        <Services />
        <Why />
        <Work />
        <ServiceArea />
        <Contact />
      </main>
      <Footer />
      <StickyCallBar />
    </div>
  );
}
