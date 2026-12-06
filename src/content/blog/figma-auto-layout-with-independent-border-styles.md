---
templateKey: blog-post
title: Figma Auto-layout with Independent Border Styling
featuredimage: /img/blog-figma-independent-borders.jpg
date: 2022-04-22T16:04:10.000Z
featuredpost: true
featuredHome: false
featuredIndex: true
archived: false
featuredOrder: null
category: figma
description: A 2022 experiment using nested layouts and inner shadows to create a beveled button, with notes on native stroke controls.
continueExploring:
  - entry:
      collection: blog
      id: extending-figma-auto-layout-beyond-components-page-template-design
    reason: "A related exploration of nested Auto Layout, extended from individual components to full page templates."
  - entry:
      collection: work
      id: enterprise-design-system
    reason: "The wider decisions involved in creating and maintaining a shared component library."
tags:
  - Figma
  - auto-layout
  - design
featuredimageCredit: Photo by Salvatore Andrea Santacroce on Unsplash
updatedDate: 2026-12-01
---

<aside class="blog-note" aria-label="Article update">
  <p><strong>Update:</strong> Figma now supports choosing which sides have a stroke and setting their weights independently. Start with the <a href="https://help.figma.com/hc/en-us/articles/360049283914-Apply-and-adjust-stroke-properties">native stroke controls</a> for those cases. I've kept this 2022 experiment as a reference for the layered and inner-shadow techniques used to create the multicolored border treatment below.</p>
</aside>

<div id="basic-figma-auto-layout" class="anchor-alias" aria-hidden="true"></div>

## The problem

Auto Layout makes it straightforward to create a button that grows with its label. In 2022, I ran into a less straightforward detail: a beveled button with different colors along its edges.

The button needed to resize with its content and support optional icons, while keeping that old-school border treatment. I tried two approaches: rectangles arranged with nested Auto Layout frames, and inner shadows that looked like borders.

### Button example

The example comes from my [Nyan UI Kit](https://www.figma.com/community/file/1091184208187937528). It needed:

- Different colors along the top/left and bottom/right edges.
- A width that grows or shrinks with the label.
- Optional leading and trailing icons.

<figure>
  <img src="/img/button-nested-auto-layout.png" alt="A beveled button with contrasting edge colors and optional icons." loading="lazy" />
  <figcaption>The target treatment combines a flexible button layout with a multicolored bevel.</figcaption>
</figure>

<div id="the-workarounds" class="anchor-alias" aria-hidden="true"></div>

## Option 1: Nested Auto Layout

The first approach uses rectangles in place of borders. An outer frame arranges the top and bottom edges vertically, while an inner frame arranges the left edge, label area, and right edge horizontally.

The left and right rectangles have fixed widths and fill the available height. The top and bottom rectangles have fixed heights and fill the available width. The label area hugs its contents.

<figure>
  <img src="/img/outline-button-layers.png" alt="Nested horizontal and vertical Auto Layout frames containing rectangles for the button edges." loading="lazy" />
  <figcaption>Nested frames keep the rectangular edges attached as the label area changes size.</figcaption>
</figure>

Inside the label wrapper, another horizontal layout handles the text and optional icons. For what it's worth, I like using uppercase layer names for overrides so they're easy to spot in an instance.

If this feels like a lot of structure for a border, I agree. It works visually, but the layer tree doesn't resemble how I'd build the button in code. That's a cost to consider when documenting it for developers.

<div id="option-2-figma-inner-shadow-effects" class="anchor-alias" aria-hidden="true"></div>

## Option 2: Inner shadow effects

The second approach keeps the button structure simpler. A horizontal Auto Layout frame handles the label and icons, while inner shadow effects create the appearance of the edges.

<figure>
  <img src="/img/layers-inner-shadow-effects.png" alt="A simpler button layer tree with inner shadow effects replacing the edge rectangles." loading="lazy" />
  <figcaption>Effects provide the bevel without the additional frames and rectangles.</figcaption>
</figure>

Because the top and left edges share one color, and the bottom and right edges share another, two effects are enough. Their offsets and other settings create the appearance of a border on each pair of sides.

<figure>
  <img src="/img/inner-shadow-properties.png" alt="Inner shadow settings used to create the two contrasting sides of the button bevel." loading="lazy" />
  <figcaption>Two positioned inner shadows create the light and dark edges.</figcaption>
</figure>

In the original setup, I entered those effect colors manually rather than linking them to color styles. The simpler layer structure still needed an explanation at handoff: these effects represented a border treatment, not a requirement to reproduce the same construction in code.

<div id="conclusion" class="anchor-alias" aria-hidden="true"></div>

## What I'd keep from this experiment

Use the native stroke controls where they fit the design. For an unusual treatment, these techniques are still useful to understand, along with their maintenance and handoff costs.

The [companion file](https://www.figma.com/community/file/1100205232137671296) includes both versions if you'd like to compare their structure and resizing behavior.
