"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProfilePortrait() {
  const [imgSrc, setImgSrc] = useState("/images/profile.jpg");

  return (
    <div className="group relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#181920] to-[#0c0d11] sm:aspect-[16/11]">
      {/* Ambient warm gold radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_25%,rgba(212,175,55,0.18),transparent_70%)]"
      />

      {/* Subtle architectural grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#2a2b3112_1px,transparent_1px),linear-gradient(to_bottom,#2a2b3112_1px,transparent_1px)] bg-[size:24px_24px]"
      />

      {/* Profile Image with smooth Emil Kowalski micro-interaction */}
      <div className="relative z-10 flex h-full w-full items-center justify-center">
        <Image
          src={imgSrc}
          alt="Hrishikesh Patil"
          width={720}
          height={960}
          priority
          sizes="(max-width: 768px) 100vw, 450px"
          className="h-full w-full object-cover object-[center_20%] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          onError={() => {
            if (imgSrc !== "/images/profile.jpg") {
              setImgSrc("/images/profile.jpg");
            }
          }}
        />
      </div>

      {/* Smooth bottom vignette gradient fading seamlessly into panel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-ink-panel via-ink-panel/70 to-transparent"
      />

      {/* Antique gold inlay hairline frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 z-30 border border-gold/20 transition-colors duration-200 group-hover:border-gold/45"
      />

      {/* Status indicator tag */}
      <div className="absolute bottom-4 left-5 z-30 flex items-center gap-2 rounded-full border border-hairline-ink/90 bg-ink-panel/90 px-3 py-1 backdrop-blur-md">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent"
        />
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-accent-ink">
          KLE Tech · CSE (AI)
        </span>
      </div>

      {/* Top contest badge */}
      <div className="absolute top-4 right-5 z-30 flex items-center gap-1.5 rounded-sm border border-gold/20 bg-ink-panel/85 px-2.5 py-0.5 backdrop-blur-md">
        <span className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-gold">
          ICPC Regionalist
        </span>
      </div>
    </div>
  );
}
