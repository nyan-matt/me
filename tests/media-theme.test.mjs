import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { stripTypeScriptTypes } from 'node:module'
import { runInNewContext } from 'node:vm'

const origin = 'https://portfolio.example'
const absolute = (value) => new URL(value, origin).href

function runComponent(name, elements, { theme = 'light', reducedMotion = false } = {}) {
  const source = readFileSync(new URL(`../src/components/${name}.astro`, import.meta.url), 'utf8')
  const script = stripTypeScriptTypes(source.match(/<script>([\s\S]*?)<\/script>/)[1])
  const root = { dataset: { theme } }
  const observers = []
  const preference = {
    matches: reducedMotion,
    listeners: [],
    addEventListener(_event, callback) { this.listeners.push(callback) },
  }
  runInNewContext(script, {
    URL,
    document: { documentElement: root, baseURI: `${origin}/work/example/`, querySelectorAll: () => elements },
    window: { location: { origin }, matchMedia: () => preference },
    MutationObserver: class {
      constructor(callback) { observers.push(callback) }
      observe(target, options) {
        assert.equal(target, root)
        assert.equal(options.attributeFilter.join(), 'data-theme')
      }
    },
  })
  return {
    theme(value) {
      root.dataset.theme = value
      observers.forEach((callback) => callback())
    },
    reducedMotion(value) {
      preference.matches = value
      preference.listeners.forEach((callback) => callback())
    },
  }
}

function frame(darkSrc) {
  let src = ''
  return {
    dataset: {
      projectSrc: '/light.moflo.json', projectDarkSrc: darkSrc,
      viewerUrl: 'https://moflo.design/viewer/', autoplay: '0', loop: '1', controls: '0',
    },
    assignments: 0,
    get src() { return src },
    set src(value) { src = value; this.assignments++ },
  }
}

function video({ darkSrc, poster, darkPoster, autoplay = false } = {}) {
  // Match SSR: themed src/poster are deferred until the client selects a theme.
  let src = darkSrc ? '' : absolute('/light.mp4')
  const attributes = new Map()
  if (autoplay) attributes.set('data-video-autoplay', '')
  if (poster && !darkPoster) attributes.set('poster', poster)
  return {
    dataset: { src: '/light.mp4', darkSrc, poster, darkPoster },
    assignments: 0, loads: 0, plays: 0, pauses: 0, currentTime: 0, paused: true, muted: false,
    download: { href: '/light.mp4' },
    get src() { return src },
    set src(value) { src = value; this.assignments++ },
    hasAttribute(name) { return attributes.has(name) },
    getAttribute(name) { return attributes.get(name) ?? null },
    setAttribute(name, value) { attributes.set(name, value) },
    removeAttribute(name) { attributes.delete(name) },
    querySelector() { return this.download },
    load() { this.loads++; this.currentTime = 0; this.paused = true },
    play() { this.plays++; this.paused = false; return Promise.resolve() },
    pause() { this.pauses++; this.paused = true },
  }
}

test('Moflo selects the initial dark source and changes only when the URL changes', () => {
  const player = frame('/dark.moflo.json')
  const page = runComponent('MofloEmbed', [player], { theme: 'dark' })
  let url = new URL(player.src)
  assert.equal(url.searchParams.get('src'), absolute('/dark.moflo.json'))
  assert.equal(url.searchParams.get('autoplay'), '0')
  assert.equal(url.searchParams.get('loop'), '1')
  assert.equal(url.searchParams.get('controls'), '0')
  assert.equal(player.assignments, 1)
  page.theme('light')
  url = new URL(player.src)
  assert.equal(url.searchParams.get('src'), absolute('/light.moflo.json'))
  assert.equal(player.assignments, 2)
  page.theme('light')
  assert.equal(player.assignments, 2)
})

test('single-source and equivalent-source Moflo embeds never reload on theme changes', () => {
  const players = [frame(), frame(absolute('/light.moflo.json'))]
  const page = runComponent('MofloEmbed', players, { theme: 'dark' })
  page.theme('light')
  page.theme('dark')
  players.forEach((player) => assert.equal(player.assignments, 1))
})

test('themed MP4 selects only the dark source and poster on initial load', () => {
  const player = video({ darkSrc: '/dark.mp4', poster: '/light.jpg', darkPoster: '/dark.jpg' })
  runComponent('VideoEmbed', [player], { theme: 'dark' })
  assert.equal(player.src, absolute('/dark.mp4'))
  assert.equal(player.download.href, absolute('/dark.mp4'))
  assert.equal(player.getAttribute('poster'), '/dark.jpg')
  assert.equal(player.assignments, 1)
  assert.equal(player.paused, true)
})

test('MP4 changes restart playback while preserving playing or manually paused state', () => {
  const player = video({ darkSrc: '/dark.mp4', autoplay: true })
  const page = runComponent('VideoEmbed', [player])
  player.currentTime = 7
  page.theme('dark')
  assert.equal(player.src, absolute('/dark.mp4'))
  assert.equal(player.currentTime, 0)
  assert.equal(player.paused, false)
  player.pause()
  const plays = player.plays
  page.theme('light')
  assert.equal(player.paused, true)
  assert.equal(player.plays, plays)
})

test('single-source videos and poster-only changes leave playback untouched', () => {
  const players = [video(), video({ poster: '/light.jpg', darkPoster: '/dark.jpg' })]
  const page = runComponent('VideoEmbed', players)
  players.forEach((player) => { player.currentTime = 7; player.paused = false })
  page.theme('dark')
  assert.equal(players[1].getAttribute('poster'), '/dark.jpg')
  page.theme('light')
  assert.equal(players[1].getAttribute('poster'), '/light.jpg')
  players.forEach((player) => {
    assert.equal(player.currentTime, 7)
    assert.equal(player.paused, false)
    assert.equal(player.loads, 0)
    assert.equal(player.assignments, 0)
    assert.equal(player.plays, 0)
  })
})

test('a shared poster remains across source changes; dark-only posters clear in light mode', () => {
  const players = [video({ darkSrc: '/dark.mp4', poster: '/shared.jpg' }), video({ darkPoster: '/dark.jpg' })]
  const page = runComponent('VideoEmbed', players, { theme: 'dark' })
  assert.equal(players[0].getAttribute('poster'), '/shared.jpg')
  assert.equal(players[1].getAttribute('poster'), '/dark.jpg')
  page.theme('light')
  assert.equal(players[0].getAttribute('poster'), '/shared.jpg')
  assert.equal(players[1].getAttribute('poster'), null)
})

test('reduced motion prevents autoplay, including after changing themes', () => {
  const player = video({ darkSrc: '/dark.mp4', autoplay: true })
  const page = runComponent('VideoEmbed', [player], { reducedMotion: true })
  assert.equal(player.muted, true)
  assert.equal(player.plays, 0)
  page.theme('dark')
  assert.equal(player.plays, 0)
  player.play()
  page.reducedMotion(true)
  assert.equal(player.paused, true)
  page.reducedMotion(false)
  assert.equal(player.paused, true)
})
