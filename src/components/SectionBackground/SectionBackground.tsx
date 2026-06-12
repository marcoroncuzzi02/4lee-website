import type { CSSProperties, ReactNode } from "react";

export type SectionOverlay = "dark" | "gradient" | "none";

interface SectionBackgroundProps {
  /** Immagine di sfondo (import da assets/images) */
  image: string;
  /** Tipo di overlay sopra la foto, per leggibilità del testo */
  overlay?: SectionOverlay;
  /** Opacità dell'overlay (0-1). Se omessa, usa il default della classe utility */
  overlayOpacity?: number;
  /** Classi extra per gestire altezza, padding, layout della sezione */
  className?: string;
  children?: ReactNode;
}

export default function SectionBackground({
  image,
  overlay = "dark",
  overlayOpacity,
  className = "",
  children,
}: SectionBackgroundProps) {
  const style = {
    backgroundImage: `url(${image})`,
    ...(overlayOpacity !== undefined && {
      "--overlay-opacity": overlayOpacity,
    }),
  } as unknown as CSSProperties;

  return (
    <section className={`section-photo ${className}`.trim()} style={style}>
      {overlay !== "none" && <div className={`overlay-${overlay}`} />}
      <div className="section-photo__content">{children}</div>
    </section>
  );
}
