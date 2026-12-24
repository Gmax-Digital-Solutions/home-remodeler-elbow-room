"use client";

import Image from "next/image";
import { images, type ImageKey } from "@/config/images";

export type Panel = { id: string; image: ImageKey; label?: React.ReactNode };

/** Photos side by side. Point at one and it takes the room, and its neighbors squeeze up. */
export function Panels({
  panels,
  open,
  setOpen,
  grow,
}: {
  panels: Panel[];
  open: string;
  setOpen: (id: string) => void;
  /** How many times wider the open one gets. */
  grow?: number;
}) {
  return (
    <div className="panels" style={grow ? ({ "--grow": grow } as React.CSSProperties) : undefined}>
      {panels.map(({ id, image, label }) => {
        const photo = images[image];
        return (
          <button
            key={id}
            type="button"
            aria-pressed={id === open}
            onClick={() => setOpen(id)}
            onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(id)}
            className="panel"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(width < 901px) 185vw, 90vw"
              style={
                {
                  "--shift": `-${photo.focus.split(" ")[0]}`,
                  objectPosition: photo.focus,
                } as React.CSSProperties
              }
            />
            {label}
          </button>
        );
      })}
    </div>
  );
}
