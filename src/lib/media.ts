/**
 * Prefer local WebP when the path is a static public image we optimised.
 * Remote (http) and SVG paths are left unchanged.
 */
export function withWebp(src?: string | null): string | undefined {
  if (!src) return undefined
  if (/^https?:\/\//i.test(src) || src.startsWith('data:')) return src
  if (/\.svg$/i.test(src)) return src
  if (/\.webp$/i.test(src)) return src
  return src.replace(/\.(png|jpe?g)$/i, '.webp')
}

export function withWebpRequired(src: string): string {
  return withWebp(src) || src
}
