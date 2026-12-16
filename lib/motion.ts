// Shared vocabulary. Journey offsets are narrative units, not seconds.
export const motion = {
  ease: 'power3.out',
  structural: 'power2.inOut',
  settle: 'power2.out',
  functional: 'power1.out',
  scrub: .55,
  journeyScrub: .45,
  parallax: 3,
  duration: .85,
  short: .28,
  stagger: .14,
  gallery: { reframe: .85 },
  hero: { text: 1.1, mobileText: .7, image: 1.25, mobileImage: .55, scale: 1.6, mobileScale: .85 },
} as const
