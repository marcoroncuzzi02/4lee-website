import type { CSSProperties } from "react";

export type FeaturedImagePosition = "left" | "right" | "center";

interface FeaturedImageBlockProps {
  /** Immagine in primo piano (import da assets/images) */
  image: string;
  alt: string;
  /** Posizione del riquadro all'interno della sezione */
  position?: FeaturedImagePosition;
  /** Larghezza del riquadro (es. "320px", "40%") */
  width?: CSSProperties["width"];
  className?: string;
}

export default function FeaturedImageBlock({
  image,
  alt,
  position = "center",
  width = "100%",
  className = "",
}: FeaturedImageBlockProps) {
  return (
    <div
      className={`featured-image-block featured-image-block--${position} ${className}`.trim()}
      style={{ width }}
    >
      <img src={image} alt={alt} />
    </div>
  );
}
