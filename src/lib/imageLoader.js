// Pre-sized WebP variants live in public/opt (w320/w768), generated from the
// originals in public/. Serving them directly keeps Vercel Image
// Optimization transformations at zero; larger requests get the original.
export default function imageLoader({ src, width }) {
  if (!src.startsWith("/") || src.startsWith("/opt/")) return src;
  const match = src.match(/^(.*)\.(webp|jpg|jpeg|png)$/i);
  if (!match) return src;
  if (width <= 384) return `/opt${match[1]}-w320.webp`;
  if (width <= 900) return `/opt${match[1]}-w768.webp`;
  return src;
}
