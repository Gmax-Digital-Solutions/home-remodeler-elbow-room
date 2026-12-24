import Image from "next/image";
import { images, type ImageKey } from "@/config/images";

/** A photo that fills whatever it's in. */
export function Photo({
  image,
  sizes = "100vw",
  first = false,
  alt,
  className = "",
}: {
  image: ImageKey;
  sizes?: string;
  first?: boolean;
  alt?: string;
  className?: string;
}) {
  const photo = images[image];
  return (
    <Image
      src={photo.src}
      alt={alt ?? photo.alt}
      fill
      sizes={sizes}
      preload={first}
      className={`object-cover ${className}`}
      style={{ objectPosition: photo.focus }}
    />
  );
}
