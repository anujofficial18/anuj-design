import type { CSSProperties } from "react";
import { SelectedWorkScroll, type SelectedWorkScrollProps } from "@/components/ui/selected-work-scroll";
import sarthiAsset from "@/assets/Bison-portfolio-work/optimized/Pricing Editor Entitlement Hierarchy.webp";
import zetCreditAsset from "@/assets/Bison-portfolio-work/optimized/LEAP.webp";
import moneyviewUxrAsset from "@/assets/Bison-portfolio-work/optimized/Frame 1321316411.webp";
import moneyviewDataAsset from "@/assets/Bison-portfolio-work/optimized/Mockuuups Free Macbook Pro Space Gray mockup on the wooden table.webp";

const settings: SelectedWorkScrollProps = {
  projects: [
    {
      title: "Sarthi AI / Trade System",
      year: "2025",
      role: "Conversational AI · Trading Terminal",
      description:
        "Explains margin shortfalls, rejected orders and account issues without the trader leaving the screen.",
      image: sarthiAsset,
      alt: "Sarthi AI trading terminal entitlement hierarchy interface",
      href: "/project/sarthi-ai",
    },
    {
      title: "ZET Credit / Simulator",
      year: "2025",
      role: "Behavioral UX · Gamified Loops",
      description:
        "Turned intimidating bureau reports into guided score simulations and actionable progress checklists.",
      image: zetCreditAsset,
      alt: "ZET Credit simulator interface",
      href: "/project/zet-credit",
    },
    {
      title: "Moneyview / Field UXR",
      year: "2024",
      role: "Field Ethnography · Regional Onboarding",
      description:
        "Field ethnography uncovering vernacular cognitive friction during instant loan disbursals across Tier 2/3 regions.",
      image: moneyviewUxrAsset,
      alt: "Moneyview field ethnography research funnel screens",
      href: "/project/moneyview-uxr",
    },
    {
      title: "Moneyview / Consent Hub",
      year: "2024",
      role: "Regulatory Systems · RBI Alignment",
      description:
        "Transformed coercive blanket permissions into transparent value-for-data permission controls.",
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

