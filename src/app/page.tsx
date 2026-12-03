import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TrustBar } from "@/components/TrustBar";
import { EmergencyBanner } from "@/components/EmergencyBanner";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { ProjectGallery } from "@/components/ProjectGallery";
import { ServiceAreasSection } from "@/components/ServiceAreasSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FaqSection } from "@/components/FaqSection";
import { EstimateFormSection } from "@/components/EstimateFormSection";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import {
  BUSINESS_INFO,
  FAQS,
  SERVICE_AREA_CITIES,
  SERVICES,
  SITE_URL,
} from "@/data/site-data";

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: BUSINESS_INFO.name,
        url: `${SITE_URL}/`,
        telephone: "+1-510-500-2651",
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/brand-logo.webp`,
          width: 512,
          height: 512,
        },
        sameAs: [BUSINESS_INFO.googleReviewsUrl],
      },
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": `${SITE_URL}/#localbusiness`,
        name: BUSINESS_INFO.name,
        url: `${SITE_URL}/`,
        image: [
          `${SITE_URL}/images/hero-climber-spar.webp`,
          `${SITE_URL}/images/about-crew-truck.webp`,
          `${SITE_URL}/images/og-image.webp`,
        ],
        telephone: "+1-510-500-2651",
        description:
          "All Terrain Tree Service Inc. provides professional tree removal, tree trimming, pruning, 24/7 emergency tree service, and complete debris cleanup across Sacramento, CA and surrounding communities.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Sacramento",
          addressRegion: "CA",
          addressCountry: "US",
        },
        areaServed: SERVICE_AREA_CITIES.map((city) => ({
          "@type": "City",
          name: `${city.name}, CA`,
        })),
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "00:00",
            closes: "23:59",
            description: "24/7 Emergency Tree Service Availability",
          },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Tree Care & Removal Services",
          itemListElement: SERVICES.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.heading,
              description: service.paragraphs.join(" "),
              areaServed: "Sacramento, CA",
            },
          })),
        },
        parentOrganization: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <TrustBar />
        <EmergencyBanner />
        <AboutSection />
        <ServicesSection />
        <WhyChooseSection />
        <ProjectGallery />
        <ServiceAreasSection />
        <ReviewsSection />
        <FaqSection />
        <EstimateFormSection />
        <FinalCtaSection />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
