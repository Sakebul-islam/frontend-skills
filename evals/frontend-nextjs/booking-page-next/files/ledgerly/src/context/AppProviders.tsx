import type { ReactNode } from "react";
import AnimationProvider from "@/context/AnimationProvider";
import { MobileMenuProvider } from "@/context/MobileMenuContext";
import { VideoModalProvider } from "@/context/VideoModalContext";

type Props = {
  children: ReactNode;
};

// Server file; every provider inside is "use client".
const AppProviders = ({ children }: Props) => (
  <VideoModalProvider>
    <MobileMenuProvider>
      <AnimationProvider>{children}</AnimationProvider>
    </MobileMenuProvider>
  </VideoModalProvider>
);

export default AppProviders;
