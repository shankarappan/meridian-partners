import { withBase } from "@/lib/paths";
import { cn } from "@/lib/utils";

type Props = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  className?: string;
  priority?: boolean;
  sizes?: string;
  style?: React.CSSProperties;
};

/**
 * Public-asset image helper for GitHub Pages.
 * Uses plain <img> so Next.js basePath is not applied twice on hydration.
 */
export function SmartImage({
  src,
  alt,
  width,
  height,
  fill,
  className,
  priority,
  style,
}: Props) {
  const resolved = withBase(src);

  if (fill) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={resolved}
        alt={alt}
        className={cn("absolute inset-0 h-full w-full", className)}
        style={style}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={resolved}
      alt={alt}
      width={width}
      height={height}
      className={className}
      style={style}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : undefined}
    />
  );
}
