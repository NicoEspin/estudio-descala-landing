import type { ImageLoaderProps } from 'next/image'
const widths = [320, 480, 640, 960, 1280, 1536]
export default function imageLoader({ src, width }: ImageLoaderProps) {
  if (!src.startsWith('/images/v2/')) return src
  const size = widths.find(item => item >= width) ?? 1536
  return src.replace(/(?:-\d+)?\.webp$/, `-${size}.webp`)
}
