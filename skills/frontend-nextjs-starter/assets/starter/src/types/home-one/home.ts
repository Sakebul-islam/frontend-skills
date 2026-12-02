import type { StaticImageData } from "next/image";
import type { NavLink } from "@/types/common/navigation";

export type ImageAsset = {
  src: StaticImageData;
  alt: string;
};

export type HeroContent = {
  subTitle: string;
  title: string;
  description: string;
  primaryCta: NavLink;
  secondaryCta: NavLink;
  image: ImageAsset;
};
