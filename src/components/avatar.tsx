"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon } from "./icons";
import { playFxAt } from "@/lib/fx-bus";
import { avatars, avatarStyle } from "@/lib/site";

/** Framed avatar. Click it to cycle through the pictures in site.config.ts */
export function Avatar({ className = "" }: { className?: string }) {
  const [index, setIndex] = useState(0);

  return (
    <div className={`relative shrink-0 ${className}`}>
      <button
        type="button"
        onClick={(event) => {
          setIndex((current) => (current + 1) % avatars.length);
          playFxAt("burst", event.currentTarget);
        }}
        data-sfx="pop"
        data-sfx-hover="tick"
        aria-label="Prince Sahani. Click to cycle through avatars."
        className="frame-corners block size-48 cursor-pointer p-2.5 transition-transform duration-200 active:scale-[0.98] sm:size-56 md:size-60 motion-reduce:transition-none"
      >
        <span
          className={`relative block size-full overflow-hidden bg-muted ${
            avatarStyle === "halftone" ? "halftone" : ""
          }`}
        >
          {avatars.map((avatar, avatarIndex) => (
            <Image
              key={avatar.src}
              src={avatar.src}
              alt={avatarIndex === index ? avatar.alt : ""}
              aria-hidden={avatarIndex !== index}
              fill
              sizes="(min-width: 768px) 240px, (min-width: 640px) 224px, 192px"
              priority={avatarIndex === 0}
              className={`object-cover transition-opacity duration-300 motion-reduce:transition-none ${
                avatarIndex === index ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </span>
      </button>
      <span
        aria-hidden="true"
        className="pointer-events-none mt-2 flex items-center justify-center gap-1 text-[10px] text-muted-foreground"
      >
        click me <Icon name="arrow-up-right" className="size-2.5" />
      </span>
    </div>
  );
}
