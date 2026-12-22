// Pre-sized WebP variants live in public/opt (w320/w768/w1200), generated
// from the originals in public/. Serving them directly keeps Vercel Image
// Optimization transformations at zero for this project; the team quota is
// shared, so nothing here may route through /_next/image.
export default function imageLoader({ src, width }) {
  if (!src.startsWith("/") || src.startsWith("/opt/")) return src;
  const match = src.match(/^(.*)\.(webp|jpg|jpeg|png)$/i);
  if (!match) return src;
  if (width <= 384) return `/opt${match[1]}-w320.webp`;
  if (width <= 900) return `/opt${match[1]}-w768.webp`;
  return `/opt${match[1]}-w1200.webp`;
}
