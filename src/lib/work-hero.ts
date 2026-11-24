import { z } from 'astro/zod'

const mediaSource = z.string().trim().min(1, 'Provide a Moflo project source.')
const aspectRatio = z.string().trim().refine((value) => {
  const parts = value.match(/^(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/)
  return parts !== null && parts.slice(1).every((part) => Number.isFinite(Number(part)) && Number(part) > 0)
}, 'Use a positive width / height, such as 16 / 9.')

// Omit hero to use featuredimage. Additional media types can extend this schema.
export const workHeroSchema = z.object({
  type: z.literal('moflo'),
  src: mediaSource,
  darkSrc: mediaSource.optional(),
  title: z.string().trim().min(1, 'Give the animation an accessible title.'),
  caption: z.string().optional(),
  aspectRatio: aspectRatio.default('16 / 9'),
  autoplay: z.boolean().default(false),
  loop: z.boolean().default(false),
  controls: z.boolean().default(true),
}).strict()

export type WorkHero = z.infer<typeof workHeroSchema>
