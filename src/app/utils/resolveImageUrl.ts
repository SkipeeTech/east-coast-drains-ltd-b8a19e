import { optimizeUnsplashUrl, type UnsplashOptimizeTier } from "./optimizeUnsplashUrl";

const RASTER_EXT_RE = /\.(jpe?g|png|gif)(\?.*)?$/i;

/**
 * Normalizes image URLs for the static template:
 * - Unsplash → sized WebP via CDN params (`fm=webp`)
 * - CMS storage masters uploaded as WebP → `.webp` extension (responsive srcSet in ResponsiveCmsImage)
 */
export function resolveImageUrl(
  url: string,
  tier: UnsplashOptimizeTier = "below"
): string {
  if (typeof url !== "string" || !url.trim()) return url;
  const trimmed = url.trim();

  if (trimmed.includes("images.unsplash.com")) {
    return optimizeUnsplashUrl(trimmed, tier);
  }

  const pathOnly = trimmed.split("#", 1)[0] ?? "";
  if (RASTER_EXT_RE.test(pathOnly)) {
    return trimmed.replace(RASTER_EXT_RE, ".webp$2");
  }

  return trimmed;
}
