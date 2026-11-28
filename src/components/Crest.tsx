/**
 * The official club crest. Always rendered from the original artwork at its natural square
 * aspect ratio (object-fit: contain): never recoloured, cropped, stretched or redrawn.
 */
export function Crest({
  size,
  className,
  alt = "Middleton & Overton Sports FC crest",
  priority = false,
}: {
  size: number;
  className?: string;
  alt?: string;
  priority?: boolean;
}) {
  return (
    <picture>
      <source srcSet="/images/middleton-overton-sports-fc-crest.webp" type="image/webp" />
      <img
        src="/images/middleton-overton-sports-fc-crest.png"
        width={size}
        height={size}
        alt={alt}
        className={className}
        style={{ objectFit: "contain", aspectRatio: "1 / 1" }}
        decoding="async"
        {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
      />
    </picture>
  );
}
