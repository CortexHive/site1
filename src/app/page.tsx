import { Metadata } from "next";
import Hero from "@/components/hero";
import PricingPackages from "@/components/pricing-packages";
import HomeAiReceptionistSpotlight from "@/components/home-ai-receptionist-spotlight";
import ServiceDivisions from "@/components/service-divisions";
import Portfolio from "@/components/portfolio";
import About from "@/components/about";
import Process from "@/components/process";
import HomeFaq from "@/components/home-faq";
import FinalCta from "@/components/final-cta";
import LeadForm from "@/components/lead-form";

export const metadata: Metadata = {
  title: "CortexHive — AI Receptionists & Websites for UK Trades",
  description:
    "Never miss a job because you missed a call. 24/7 British AI receptionists, websites from £99 & custom software for UK trades.",
  alternates: {
    canonical: "https://cortexhive.co.uk",
  },
  openGraph: {
    title: "CortexHive — AI Receptionists & Websites for UK Trades",
    description:
      "Never miss a job because you missed a call. 24/7 British AI receptionists, websites from £99 & custom software for UK trades.",
    url: "https://cortexhive.co.uk",
    siteName: "CortexHive",
    locale: "en_GB",
    type: "website",
  },
};

export default function Home() {
  return (
    <>
      {/* Sections 1 & 2: Hero + Trust & Core Capabilities */}
      <Hero />

      {/* Section 3: AI Receptionist */}
      <HomeAiReceptionistSpotlight />

      {/* Section 4: Website Design for Small Businesses (£99 / £349 / £699) */}
      <PricingPackages />

      {/* Sections 5 & 6: AI Automation + Custom Software & SaaS Development */}
      <ServiceDivisions />

      {/* Section 7: Our Products & Portfolio (MarkScheme, AuraPDF, Rydigo, Skyview) */}
      <Portfolio homepage />

      {/* Section 8: Why Choose CortexHive */}
      <About />

      {/* Section 9: How It Works (Discover, Plan, Build, Launch) */}
      <Process />

      {/* Section 10: FAQ */}
      <HomeFaq />

      {/* Section 11: Final CTA */}
      <FinalCta />

      {/* Consultation & Enquiry Form */}
      <LeadForm />
    </>
  );
}
