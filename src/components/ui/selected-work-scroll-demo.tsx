import type { CSSProperties } from "react";
import { SelectedWorkScroll, type SelectedWorkScrollProps } from "@/components/ui/selected-work-scroll";
import sarthiAsset from "@/assets/Bison-portfolio-work/optimized/Pricing Editor Entitlement Hierarchy.png";
import zetCreditAsset from "@/assets/Bison-portfolio-work/optimized/LEAP.png";
import moneyviewUxrAsset from "@/assets/Bison-portfolio-work/optimized/Frame 1321316411.jpg";
import moneyviewDataAsset from "@/assets/Bison-portfolio-work/optimized/Mockuuups Free Macbook Pro Space Gray mockup on the wooden table.jpeg";

const settings: SelectedWorkScrollProps = {
  projects: [
    {
      title: "Sarthi AI / Trade System",
      year: "2025",
      role: "Conversational AI · Trading Terminal",
      description:
        "Autonomous AI assistant diagnosing margin deficits and order rejects in under 3 seconds for 10,000+ active traders.",
      image: sarthiAsset,
      alt: "Sarthi AI trading terminal entitlement hierarchy interface",
      href: "/project/sarthi-ai",
    },
    {
      title: "ZET Credit / Simulator",
      year: "2025",
      role: "Behavioral UX · Gamified Loops",
      description:
        "Turned punitive credit score anxieties into actionable progress checklists and +42 pts average score lift.",
      image: zetCreditAsset,
      alt: "ZET Credit simulator interface",
      href: "/project/zet-credit",
    },
    {
      title: "Moneyview / Field UXR",
      year: "2024",
      role: "Field Ethnography · 12-City Sprint",
      description:
        "Cut loan disbursal drop-off by 48% across Tier 2/3 regions by uncovering vernacular cognitive friction.",
      image: moneyviewUxrAsset,
      alt: "Moneyview field ethnography research funnel screens",
      href: "/project/moneyview-uxr",
    },
    {
      title: "Moneyview / Consent Hub",
      year: "2024",
      role: "Regulatory Systems · RBI Compliance",
      description:
        "Transformed coercive blanket permissions into transparent value-for-data trade-offs with 92% comprehension.",
      image: moneyviewDataAsset,
      alt: "Moneyview Consent Hub on MacBook Pro",
      href: "/project/moneyview-data",
    },
  ],
  heading: "Selected / work",
  kicker: "",
  showCount: false,
  ctaLabel: "",
  ctaHref: "",
  minScale: 0.4,
  backgroundColor: "#FFFFFF",
  inkColor: "#0B1E36",
  accentColor: "#0B69D4",
  titleFont: "",
  fontFamily: "var(--font-family-body)",
  style: {
    "--sws-title": "var(--font-family-heading)",
  } as CSSProperties,
};

export function SelectedWorkScrollDemo(props: Partial<SelectedWorkScrollProps>) {
  return <SelectedWorkScroll {...settings} {...props} />;
}

export default SelectedWorkScrollDemo;

