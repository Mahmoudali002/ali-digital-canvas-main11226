import type { ImageAsset } from "@/content/types";

interface PortraitImageProps {
  asset: ImageAsset;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

export function PortraitImage({
  asset,
  priority = false,
  sizes = "(min-width: 1024px) 440px, (min-width: 640px) 70vw, 92vw",
  className = "",
}: PortraitImageProps) {
  const priorityAttr = priority
    ? ({ fetchpriority: "high" } as Record<string, string>)
    : undefined;

  return (
    <picture>
      {asset.srcSetWebp && (
        <source type="image/webp" srcSet={asset.srcSetWebp} sizes={sizes} />
      )}
      <img
        src={asset.src}
        alt={asset.alt}
        width={asset.width}
        height={asset.height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={className}
        {...priorityAttr}
      />
    </picture>
  );
}

export default PortraitImage;
