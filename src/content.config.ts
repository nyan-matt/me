import { defineCollection, reference } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'
import { workCategoryIds } from './lib/work'
import { workHeroSchema } from './lib/work-hero'

const imagePath = z.string().optional()
const tags = z.array(z.string()).optional().default([])
const continueExploring = z.array(z.object({
  entry: z.object({
    collection: z.enum(['work', 'blog']),
    id: z.string().trim().min(1),
  }).pipe(z.union([reference('work'), reference('blog')])),
  reason: z.string().trim().min(1).optional(),
}).strict()).max(3).optional()
const editorialFields = {
  archived: z.boolean().optional().default(false),
  category: z.string().optional(),
  featuredHome: z.boolean().optional(),
  featuredIndex: z.boolean().optional(),
  featuredOrder: z.number().nullable().optional(),
}

const contentPattern = '**/*.{md,mdx}'

const blog = defineCollection({
  loader: glob({ pattern: contentPattern, base: './src/content/blog' }),
  schema: z.object({
    templateKey: z.string().optional(),
    title: z.string(),
    description: z.string().optional().default(''),
    date: z.coerce.date(),
    featuredpost: z.boolean().optional().default(false),
    featuredimage: imagePath,
    featuredimageCredit: z.string().optional(),
    updatedDate: z.coerce.date().optional(),
    ...editorialFields,
    continueExploring,
    tags,
  }),
})

const work = defineCollection({
  loader: glob({ pattern: contentPattern, base: './src/content/work' }),
  schema: z.object({
    templateKey: z.string().optional(),
    title: z.string(),
    description: z.string().optional().default(''),
    date: z.coerce.date().optional(),
    workdate: z.string().optional(),
    featuredpost: z.boolean().optional().default(false),
    featuredimage: imagePath,
    cardimage: imagePath,
    featuredimageAlt: z.string().optional(),
    hero: workHeroSchema.optional(),
    cardcolor: z.string().optional(),
    ...editorialFields,
    categories: z.array(z.enum(workCategoryIds)).min(1),
    indexOrder: z.number().int().nonnegative().optional(),
    projectType: z.enum(['case-study', 'concept', 'experiment']).default('case-study'),
    overview: z.object({
      problem: z.string().min(1),
      role: z.string().min(1),
      outcome: z.string().min(1),
    }).optional(),
    relatedPosts: z.array(reference('blog')).default([]),
    continueExploring,
    summary: z.string().optional().default(''),
    roles: z.string().optional().default(''),
    learning: z.string().optional().default(''),
    showcase1: z.any().optional(),
    showcase2: z.any().optional(),
    tags,
  }),
})

const pages = defineCollection({
  loader: glob({ pattern: contentPattern, base: './src/content/pages' }),
  schema: z.object({
    templateKey: z.string().optional(),
    title: z.string(),
    seoTitle: z.string().trim().min(1).optional(),
    image: imagePath,
    subheading: z.string().optional().default(''),
    currentRole: z.string().optional(),
    currentRoleEmoji: z.string().optional(),
  }),
})

export const collections = { blog, work, pages }
