"use client";

import { useEffect, useRef } from "react";
import { useVideoModal } from "@/context/VideoModalContext";
import { getLenis } from "@/lib/lenis";
import CloseIcon from "@/icons/CloseIcon";

/**
 * One global YouTube modal on a native <dialog> (works with or without Bootstrap).
 * Trigger anywhere: const { openVideo } = useVideoModal(); <button onClick={() => openVideo("VIDEO_ID")}>
 * Esc, the close button and a backdrop click close it; Lenis pauses while it is open.
 */
const VideoModal = () => {
  const { videoId, closeVideo } = useVideoModal();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (videoId && !dialog.open) {
      dialog.showModal();
      getLenis()?.stop();
    }
    if (!videoId && dialog.open) dialog.close();
  }, [videoId]);

  return (
    <dialog
      ref={dialogRef}
      className="video-dialog"
      aria-label="Video"
      onClose={() => {
        getLenis()?.start();
        closeVideo();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current?.close();
      }}
    >
      <button type="button" className="video-dialog__close" aria-label="Close video" onClick={() => dialogRef.current?.close()}>
        <CloseIcon size={20} />
      </button>
      <div className="ratio ratio-16x9">
        {videoId && (
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
            title="Video player"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        )}
      </div>
    </dialog>
  );
};

export default VideoModal;
