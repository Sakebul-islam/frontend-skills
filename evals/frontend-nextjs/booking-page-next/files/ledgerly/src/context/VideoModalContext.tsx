"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

interface VideoModalContextType {
  videoId: string | null;
  openVideo: (id: string) => void;
  closeVideo: () => void;
}

const VideoModalContext = createContext<VideoModalContextType | undefined>(undefined);

export const VideoModalProvider = ({ children }: { children: ReactNode }) => {
  const [videoId, setVideoId] = useState<string | null>(null);

  return (
    <VideoModalContext.Provider
      value={{ videoId, openVideo: (id) => setVideoId(id), closeVideo: () => setVideoId(null) }}
    >
      {children}
    </VideoModalContext.Provider>
  );
};

export const useVideoModal = () => {
  const context = useContext(VideoModalContext);
  if (context === undefined) {
    throw new Error("useVideoModal must be used within a VideoModalProvider");
  }
  return context;
};
