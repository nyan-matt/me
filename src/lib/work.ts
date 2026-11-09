export const workCategoryIds = [
  'product-design',
  'design-systems',
  'design-engineering',
] as const

export type WorkCategory = (typeof workCategoryIds)[number]

export const workCategories: Record<WorkCategory, { title: string; description: string }> = {
  'product-design': {
    title: 'Product Design',
    description: 'Research, interaction design, and product decisions for complex workflows.',
  },
  'design-systems': {
    title: 'Design Systems & Tooling',
    description: 'Shared foundations, patterns, and tools that help teams design and build together.',
  },
  'design-engineering': {
    title: 'Design Engineering & Experiments',
    description: 'Personal projects exploring interfaces, code, and the process of building a working product.',
  },
}

export const projectTypes = {
  'case-study': 'Case study',
  concept: 'Concept exploration',
  experiment: 'Personal experiment',
} as const
