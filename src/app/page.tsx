import { Metadata } from "next";
import Hero from "@/components/hero";
import PricingPackages from "@/components/pricing-packages";
import VisualServices from "@/components/visual-services";
import Portfolio from "@/components/portfolio";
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
      <Hero />
      <VisualServices />
      <PricingPackages />
      <Portfolio homepage />
      <LeadForm />
    </>
  );
}
