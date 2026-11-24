import test from 'node:test'
import assert from 'node:assert/strict'
import { workHeroSchema } from '../src/lib/work-hero.ts'

const minimal = { type: 'moflo', src: '/assets/demo.moflo.json', title: 'Product demonstration' }

test('existing case studies can omit hero; minimal Moflo configuration gets playback defaults', () => {
  assert.equal(workHeroSchema.optional().parse(undefined), undefined)
  assert.deepEqual(workHeroSchema.parse(minimal), {
    ...minimal, aspectRatio: '16 / 9', autoplay: false, loop: false, controls: true,
  })
})

test('themed projects retain explicit playback and presentation choices', () => {
  const configured = {
    ...minimal, darkSrc: '/assets/demo-dark.moflo.json', caption: 'Product in use.',
    aspectRatio: '4/3', autoplay: true, loop: true, controls: false,
  }
  assert.deepEqual(workHeroSchema.parse(configured), configured)
})

test('missing sources, accessible titles, and misnamed or unsupported fields fail at authoring time', () => {
  for (const input of [
    { ...minimal, src: undefined }, { ...minimal, src: ' ' },
    { ...minimal, title: undefined }, { ...minimal, title: ' ' },
    { ...minimal, darkSrc: '' }, { ...minimal, darksrc: '/wrong-case.json' },
    { ...minimal, type: 'sequence' }, { ...minimal, loading: 'lazy' },
    { ...minimal, autoplay: 'false' }, { ...minimal, loop: 'true' },
    { ...minimal, controls: 'false' },
  ]) assert.equal(workHeroSchema.safeParse(input).success, false, JSON.stringify(input))
})

test('aspect ratios reserve usable space and reject zero or invalid CSS values', () => {
  for (const aspectRatio of ['16 / 9', '9/16', '1 / 1', '2.35 / 1']) {
    assert.equal(workHeroSchema.safeParse({ ...minimal, aspectRatio }).success, true, aspectRatio)
  }
  for (const aspectRatio of ['', 'auto', '16:9', '0 / 9', '16 / 0', '-4 / 3']) {
    assert.equal(workHeroSchema.safeParse({ ...minimal, aspectRatio }).success, false, aspectRatio)
  }
})
