export const workCategoryIds = [
  'product-design',
  'design-systems',
  'design-engineering',
] as const

export type WorkCategory = (typeof workCategoryIds)[number]

export const workCategories: Record<WorkCategory, { title: string }> = {
  'product-design': {
    title: 'Product Design',
  },
  'design-systems': {
    title: 'Design Systems',
  },
  'design-engineering': {
    title: 'Design Engineering',
  },
}

export const projectTypes = {
  'case-study': 'Case study',
  concept: 'Concept exploration',
  experiment: 'Personal experiment',
} as const
