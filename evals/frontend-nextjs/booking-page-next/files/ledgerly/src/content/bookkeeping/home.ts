import type { HeroContent } from "@/types/bookkeeping/home";
import heroThumb from "@/assets/images/hero/hero-thumb-1.svg";

// All copy and images for the Bookkeeping demo sections. Components never hardcode content.
// Write niche-specific copy with plausible data (frontend design-direction §5).
export const heroContent: HeroContent = {
  subTitle: "Bookkeeping for small businesses",
  title: "Your books, reconciled before month-end",
  description: "Ledgerly pulls in your bank and card feeds, matches each transaction to its receipt and category, and hands your accountant a closed month instead of a shoebox.",
  primaryCta: { label: "Start free trial", href: "/bookkeeping/about" },
  secondaryCta: { label: "See how it works", href: "/bookkeeping/about" },
  image: { src: heroThumb, alt: "Ledgerly reconciliation view for March: seven bank transactions matched to receipts and a closing balance of $48,214.60" },
};
