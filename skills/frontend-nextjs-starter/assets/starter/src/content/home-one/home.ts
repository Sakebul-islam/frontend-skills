import type { HeroContent } from "@/types/home-one/home";
import heroThumb from "@/assets/images/hero/hero-thumb-1.svg";

// All copy and images for the Home One sections. Components never hardcode content.
// Write niche-specific copy with plausible data (frontend design-direction §5).
export const heroContent: HeroContent = {
  subTitle: "__HERO_SUBTITLE__",
  title: "__HERO_HEADLINE__",
  description: "__HERO_DESCRIPTION__",
  primaryCta: { label: "__PRIMARY_CTA__", href: "/home-one/about" },
  secondaryCta: { label: "__SECONDARY_CTA__", href: "/home-one/about" },
  image: { src: heroThumb, alt: "__HERO_IMAGE_ALT__" },
};
