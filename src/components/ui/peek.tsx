import Image from "next/image";
import { images, type ImageKey } from "@/config/images";

/** A photo behind a moving wall. Widen the room and you see who else is there. See rooms.css. */
export function Peek({
  image,
  on = true,
  first = false,
  focus,
  className = "peek",
}: {
  image: ImageKey;
  /** False hides it, for photos that take turns in one place. */
  on?: boolean;
  first?: boolean;
  /** Who to keep in view while the room is small, if it isn't the photo's own focus. */
  focus?: string;
  className?: string;
}) {
  const photo = images[image];
  const [x, y] = (focus ?? photo.focus).split(" ").map((v) => parseFloat(v) / 100);
  return (
    <div
      className={className}
      data-on={on}
      style={{ "--a": photo.width / photo.height, "--fx": x, "--fy": y } as React.CSSProperties}
    >
      <Image
        src={photo.src}
        alt={on ? photo.alt : ""}
        width={photo.width}
        height={photo.height}
        sizes="(width < 901px) 190vw, 100vw"
        preload={first}
      />
    </div>
  );
}
