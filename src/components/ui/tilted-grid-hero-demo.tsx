import { TiltedGridHero, type TiltedGridImage } from "@/components/ui/tilted-grid-hero";

import img1 from "@/assets/Bison-portfolio-work/optimized/Pricing Editor Entitlement Hierarchy.webp";
import img2 from "@/assets/Bison-portfolio-work/optimized/Frame 1321316410.webp";
import img3 from "@/assets/Bison-portfolio-work/optimized/LEAP.webp";
import img4 from "@/assets/Bison-portfolio-work/optimized/Frame 1321316411.webp";
import img5 from "@/assets/Bison-portfolio-work/optimized/Login.webp";
import img6 from "@/assets/Bison-portfolio-work/optimized/Entitlements 363.webp";
import img7 from "@/assets/Bison-portfolio-work/optimized/Frame 84.webp";
import img8 from "@/assets/Bison-portfolio-work/optimized/Frame 85.webp";
import img9 from "@/assets/Bison-portfolio-work/optimized/ScholarShield Step.webp";
import img10 from "@/assets/Bison-portfolio-work/optimized/Mockuuups Free Macbook Pro Space Gray mockup on the wooden table.webp";

const IMAGES: TiltedGridImage[] = [
  { src: img1, alt: "Pricing Editor & Entitlement Matrix" },
  { src: img2, alt: "Library & Book Reservation Interface" },
  { src: img3, alt: "LEAP — AI Financial Workspace" },
  { src: img4, alt: "Buletin Mobile News Flow" },
  { src: img5, alt: "Authentication & Access Flow" },
  { src: img6, alt: "Entitlements & Policy Controls" },
  { src: img7, alt: "Catalog & Discovery Interface" },
  { src: img8, alt: "FocusRead Reading Companion" },
  { src: img9, alt: "ScholarShield Step Onboarding Flow" },
  { src: img10, alt: "Consent Hub MacBook Workspace" },
];

export default function TiltedGridHeroDemo() {
  return (
    <TiltedGridHero
      images={IMAGES}
      className="h-[560px] w-full rounded-lg border border-border bg-background"
    >
      <div className="relative z-10 flex h-full flex-col items-center justify-between py-12 text-center">
        <div className="px-6">
          <h1 className="text-balance text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
            Every frame,
            <br />
            brought into focus.
          </h1>
        </div>
        <p className="max-w-md text-balance px-6 text-sm text-muted-foreground">
          Images curve in from one edge, flatten out at the centre, then fade
          away round the other.
        </p>
      </div>
    </TiltedGridHero>
  );
}

