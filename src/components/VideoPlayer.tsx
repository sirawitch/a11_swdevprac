"use client";

import React, { useRef, useEffect } from "react";

interface VideoPlayerProps {
  vdoSrc: string;
  isPlaying: boolean;
}

export default function VideoPlayer({ vdoSrc, isPlaying }: VideoPlayerProps) {
  const vdoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // กำหนดเงื่อนไขการ play/pause
    if (isPlaying) {
      vdoRef.current?.play();
    } else {
      vdoRef.current?.pause();
    }
  }, [isPlaying]); // useEffect จะทำงานเมื่อค่า isPlaying เปลี่ยน

  return (
    <video className="w-full h-auto" src={vdoSrc} ref={vdoRef} loop muted />
  );
}
