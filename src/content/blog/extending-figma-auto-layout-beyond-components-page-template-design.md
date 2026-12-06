---
templateKey: blog-post
title: Building adaptable page templates with Figma Auto Layout
featuredimage: /img/blog-figma-auto-layout.jpg
date: 2022-09-18
featuredpost: true
featuredHome: true
featuredIndex: true
archived: false
featuredOrder: 2
category: figma
description: Using nested layouts to make page designs easier to resize, vary, and maintain.
continueExploring:
  - entry:
      collection: work
      id: enterprise-design-system
    reason: "How reusable components and patterns fit into a library supporting multiple product teams."
  - entry:
      collection: blog
      id: figma-auto-layout-with-independent-border-styles
    reason: "An earlier experiment exploring Auto Layout structure and its maintenance tradeoffs at the component level."
  - entry:
      collection: blog
      id: supporting-high-density-enterprise-uis
    reason: "How spacing and density choices affect the usefulness of enterprise page layouts."
tags:
  - figma
  - ui
  - auto-layout
  - process
featuredimageCredit: Photo by Mariia Shalabaieva on Unsplash
updatedDate: 2026-12-01
---

<div id="summary" class="anchor-alias" aria-hidden="true"></div>

While working on a desktop application, I needed to resize a prototype for usability-test participants using smaller displays. The application shipped with its own computer and monitor, so our designs targeted a known resolution. The test setup was different.

Because the screens used nested Auto Layout frames, I could change the parent dimensions and let the contents adjust. That saved days of manually repositioning elements across dozens of screens. It was a pretty immediate return on the time spent setting up the layouts.

This post walks through that approach: using Auto Layout to connect the parts of a page so changes in one area don't leave you nudging everything else back into place.

<figure>
  <video width="100%" muted loop controls playsinline preload="metadata" poster="/img/blog-step-3-output.png" aria-label="Demonstration of a page template adapting with Auto Layout">
    <source src="/img/page-auto-layout-0.mp4" type="video/mp4" />
    <p><a href="/img/page-auto-layout-0.mp4">Watch the page-template demonstration.</a></p>
  </video>
  <figcaption>The page structure adjusts as its dimensions and component states change.</figcaption>
</figure>

<aside class="blog-note" aria-label="Article update">
  <p><strong>About this example:</strong> The screenshots and companion file come from the original 2022 article. Figma now supports <a href="https://help.figma.com/hc/en-us/articles/31289464393751-Use-the-horizontal-and-vertical-flows-in-auto-layout">wrapping</a> and a <a href="https://help.figma.com/hc/en-us/articles/31289469907863-Use-the-grid-auto-layout-flow">grid flow</a> in Auto Layout. This example uses nested horizontal and vertical frames to explain the layout relationships.</p>
</aside>

You can duplicate the [companion Figma file](https://www.figma.com/community/file/1153449469932166395) and follow along, or jump to [building the page template](#building-the-page-template).

<div id="inside-out---components---atoms-and-molecules" class="anchor-alias" aria-hidden="true"></div>

## Start with components

If you're like me, your first use of Auto Layout was probably a button. Wrap a label in a frame, add padding, and the component grows with its content. Add leading and trailing icons, and those elements need to behave together too.

<figure>
  <img src="/img/blog-inside-out.png" alt="Figma layers and Auto Layout settings for a button with a label and icons." loading="lazy" />
  <figcaption>The button's layout keeps its label, icons, and padding aligned as the content changes.</figcaption>
</figure>

<div id="peer-components---molecules-and-simple-organisms" class="anchor-alias" aria-hidden="true"></div>

## Arrange component groups

The next level is about relationships between components. A dialog footer, for example, might align primary and secondary buttons to the right, with a separate action on the left.

<figure>
  <img src="/img/blog-peer-component.png" alt="Auto Layout settings for a button container with primary, secondary, and optional actions." loading="lazy" />
  <figcaption>A shared button container keeps spacing and alignment consistent as actions are shown or hidden.</figcaption>
</figure>

These groups often become reusable patterns. Page headers, navigation, and search controls can follow the same idea: each part manages its own contents, while a parent frame manages how the parts fit together.

<div id="extending-auto-layout-usage-beyond-atoms-molecules-and-simple-organisms" class="anchor-alias" aria-hidden="true"></div>

## Decide when to add page structure

Once we've placed components on a page, it's tempting to rely on guides and a little nudging to keep everything aligned. But those relationships exist only in the positions we've chosen. Change one component's size and you may need to adjust its neighbors by hand.

That can feel like whack-a-mole. A page layout makes those relationships explicit, but setting it up also takes effort.

I prefer to keep early exploration flexible. When the structure is still changing, I avoid spending too much time maintaining a detailed page template. Once patterns settle and I need to produce variations, the investment becomes easier to justify. The right moment depends on your workflow and how much reuse you expect.

<div id="building-our-page-scaffoling" class="anchor-alias" aria-hidden="true"></div>

## Building the page template

Our example has a collapsible side navigation, page header, tabs, table actions, a table, and pagination. We'll use fixed dimensions where the content is predictable and let the remaining areas fill the available space.

<div id="step-1" class="anchor-alias" aria-hidden="true"></div>

### Step 1: Divide navigation and content

Set the parent frame to horizontal Auto Layout, with a fixed width and height. Add two children: the **SideNav** component and a **Main Content** frame.

<figure>
  <img src="/img/blog-step-1-inputs.png" alt="A horizontal parent frame containing SideNav and Main Content, with their resizing settings." loading="lazy" />
  <figcaption>SideNav keeps its configured width; Main Content fills the space beside it.</figcaption>
</figure>

SideNav has collapsed and expanded variants, each with a fixed width. Set Main Content's width to **Fill container** and its layout direction to vertical. Switching the navigation variant then changes the width available to the content without requiring a separate page layout.

<div id="step-2" class="anchor-alias" aria-hidden="true"></div>

### Step 2: Add the page header

Add the **Page Header** component to Main Content and set its width to **Fill container**. Its internal Auto Layout settings manage the title and other header elements.

<figure>
  <img src="/img/blog-step-2-inputs.png" alt="Page Header component settings with its width set to Fill container." loading="lazy" />
  <figcaption>The header follows the width of Main Content while managing its own internal layout.</figcaption>
</figure>

<figure>
  <img src="/img/blog-step-2-output.png" alt="The resulting page with side navigation and a header in the main content area." loading="lazy" />
  <figcaption>The first two page regions are connected through their resizing rules.</figcaption>
</figure>

<div id="step-3-" class="anchor-alias" aria-hidden="true"></div>

### Step 3: Stack the content sections

Below the header, add a **Tab Bar**, **Table Actions**, **Table Container**, and **Pagination Container**. Main Content's vertical layout keeps them in order and applies consistent spacing.

<figure>
  <img src="/img/blog-step-3-inputs.png" alt="Nested Auto Layout settings for the tabs, table actions, table, and pagination." loading="lazy" />
  <figcaption>Each section manages its contents; the parent frame manages the spacing between sections.</figcaption>
</figure>

<figure>
  <img src="/img/blog-step-3-output.png" alt="The assembled page template with navigation, header, tabs, table controls, rows, and pagination." loading="lazy" />
  <figcaption>Pagination follows the table as its content changes, without manual repositioning.</figcaption>
</figure>

<div id="step-4" class="anchor-alias" aria-hidden="true"></div>

### Step 4: Configure table columns

Set the Table Container to horizontal Auto Layout, with its width filling the container and its height hugging its contents. The columns sit side by side, with cells stacked vertically inside each column.

Some columns need predictable widths. In this example, the **Checkbox Column** is fixed at 60px. The **Description Column** fills the remaining space, allowing the table to adapt to the page width.

<figure>
  <img src="/img/blog-step-4-inputs.png" alt="Table column settings comparing a fixed-width checkbox column with a description column that fills available space." loading="lazy" />
  <figcaption>Fixed and flexible columns divide the available table width according to their content needs.</figcaption>
</figure>

A few things to watch for:

- Keep the resizing rules of columns and their cells compatible. A flexible column with fixed-width cells can leave unexpected gaps.
- In this example, columns set to Fill container share the remaining width equally.
- If every column has a fixed width, a wider table container can leave unused space. Giving at least one column a flexible width helps.
- Decide how long text should behave. Truncation can keep rows compact, but the layout still needs a way to accommodate important content.

<div id="why-are-we-doing-this-again" class="anchor-alias" aria-hidden="true"></div>

## A few practical questions

<div id="what-is-the-advantage-to-this-approach-if-most-of-my-screen-designs-are-static-can-i-use-this-for-responsive-design" class="anchor-alias" aria-hidden="true"></div>

### Does this replace responsive design?

It helps a layout adapt, but you still need to decide what should happen at different sizes. Navigation may change form, table columns may need different priorities, and actions may move.

Figma's newer wrapping and grid options give us more ways to represent those behaviors. The point of this example is to make resizing and content changes easier to maintain, while leaving those design decisions explicit.

<div id="cant-i-achieve-similar-results-using-grids-and-constraints" class="anchor-alias" aria-hidden="true"></div>

### What about grids and constraints?

Layout guides and constraints can also help position and resize content. In the original example, I preferred Auto Layout because it made the relationships between neighboring components easier to manage.

Figma's newer Auto Layout grid is another option for two-dimensional layouts. It's distinct from the layout guides discussed in the original article, so it's worth considering when choosing how to build a template today.

<div id="can-you-componentize-page-templates" class="anchor-alias" aria-hidden="true"></div>

### Should the whole page be a component?

It can be, but I'd first try the structure as ordinary Auto Layout frames. Page components are useful when the structure is stable and the variations are predictable. They become harder to work with when every instance needs a different arrangement of children.

Start with the amount of structure you need, then make a reusable component when the repeated pattern is clear.

## Wrap up

For me, the payoff comes when a change stops being a series of manual fixes. A different navigation state, more table rows, or a smaller test viewport should be something the layout can handle.

Try changing those conditions in the [companion file](https://www.figma.com/community/file/1153449469932166395). It's a useful way to see which relationships are already defined and which still depend on a designer nudging things back into place.
