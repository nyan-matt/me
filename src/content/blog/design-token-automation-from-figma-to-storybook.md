---
templateKey: blog-post
title: Design token automation from Figma to Storybook
featuredimage: /img/blog-design-automation-figma-storybook.png
date: 2023-02-23
featuredpost: true
featuredHome: true
featuredIndex: true
archived: false
featuredOrder: 1
category: design-systems

description: A proof of concept connecting Figma tokens, CSS variables, components, and Storybook through an automated workflow.
continueExploring:
  - entry:
      collection: work
      id: tokenlink
    reason: "A later project giving token inspection, editing, and export a dedicated workspace."
  - entry:
      collection: work
      id: enterprise-design-system
    reason: "How shared foundations and division-owned components supported scientific product teams."
  - entry:
      collection: blog
      id: supporting-high-density-enterprise-uis
    reason: "An example of the design decisions a token system needs to support beyond color and branding."
tags:
  - figma
  - design-tokens
  - style-dictionary
  - automation
  - stenciljs
  - storybook
  - process

updatedDate: 2026-12-01
---

This proof of concept connects Figma tokens to CSS variables, a themed button component, and Storybook. Pushing a token change to GitHub triggers a pipeline that rebuilds the component documentation, making the updated design available for review.

<aside class="blog-note" aria-label="Article update">
  <p><strong>About this example:</strong> I built this experiment in 2023. Figma now has <a href="https://help.figma.com/hc/en-us/articles/15339657135383-Guide-to-variables-in-Figma">native variables and modes</a>, and token tooling has evolved. I've retained the original workflow, code examples, and screenshots here. For a new implementation, check the current <a href="https://github.com/tokens-studio/sd-transforms">Tokens Studio transforms</a> and Style Dictionary documentation for compatible versions and APIs.</p>
</aside>

<div id="scenario" class="anchor-alias" aria-hidden="true"></div>
<div id="investigating-a-design-automation-pipeline" class="anchor-alias" aria-hidden="true"></div>

## The problem behind the experiment

Imagine a team maintaining a Figma library while developers manually translate its colors, spacing, and typography into code. Both teams care about the result, but under release pressure those updates can drift apart. Could a shared token pipeline remove some of that repeated work?

That's a fictionalized scenario drawn from familiar problems. It gave me a manageable starting point: one button, two brands, and a way to carry a design change through to a working component.

This walkthrough assumes some familiarity with design tokens and front-end development. It focuses on the connections between tools, with the full implementation available in the demo repositories.

<div id="high-level-workflow" class="anchor-alias" aria-hidden="true"></div>

## The workflow

1. Manage the tokens in Figma using Tokens Studio.
2. Store them in a GitHub repository with version history.
3. Transform the token JSON into CSS variables.
4. Apply those variables to a Stencil component.
5. Build and publish Storybook with the updated component.

<figure>
  <img src="/img/blog-token-workflow.png" alt="Workflow connecting Figma and Tokens Studio to a token repository, CSS transforms, Stencil components, and Storybook." loading="lazy" />
  <figcaption>A token change moves through two repositories: one builds the styles, and the other builds the components and documentation.</figcaption>
</figure>

### Resources for this demo

- [Figma button component](https://www.figma.com/community/file/1216594232712914852): the design and its two brand treatments.
- [token-demo-src](https://github.com/nyan-matt/token-demo-src): token files, transforms, and the workflow that builds CSS.
- [stencil-storybook-token-demo](https://github.com/nyan-matt/stencil-storybook-token-demo): the component, stories, and publishing workflow.
- [Published Storybook](https://nyan-matt.github.io/stencil-storybook-token-demo/): the working multi-theme button.

<div id="figma--design-tokens" class="anchor-alias" aria-hidden="true"></div>

## 1. Manage and share the tokens

For this demo, I used Tokens Studio, then also known as Figma Tokens. The button references tokens for color, padding, typography, and other visual properties. Supporting two brands gives us a useful test: the same component should respond to a different set of values.

<div class="columns">
  <figure class="column">
    <img src="/img/blog-brand-a-buttons.png" alt="Figma button variants using the Brand A token values." loading="lazy" />
    <figcaption>The button variants with Brand A values.</figcaption>
  </figure>
  <figure class="column">
    <img src="/img/blog-brand-b-buttons.png" alt="The same Figma button variants using the Brand B token values." loading="lazy" />
    <figcaption>The same component structure with Brand B values.</figcaption>
  </figure>
</div>

The `base` set contains values such as color and spacing scales. The `brand-a` and `brand-b` sets give those values context through aliases. Our components reference the same token names, while the selected brand determines their values.

<div id="setting-up-your-github-repository" class="anchor-alias" aria-hidden="true"></div>

### Store the tokens in GitHub

I used a GitHub repository as the shared source for the token files. Changes made through the plugin can be pushed to the repository, and changes made outside Figma can be pulled back in. That also gives us version history and an event we can use to trigger a build.

The [example token file](https://github.com/nyan-matt/token-demo-src/blob/main/input/design-tokens.json) is available in the demo repository. Tokens Studio documents its [GitHub sync setup](https://docs.tokens.studio/sync/github) separately.

## 2. Transform tokens into CSS

<div id="using-token-transformer" class="anchor-alias" aria-hidden="true"></div>

### Resolve references with Token Transformer

The original pipeline used Token Transformer to prepare Tokens Studio's JSON for Style Dictionary. For example, a brand token could reference a base color like this:

```json
{
  "color-primary": {
    "default": {
      "value": "{color-base-green.60}",
      "type": "color"
    }
  }
}
```

Here, `color-primary.default` takes its value from `color-base-green.60`. If you've used CSS or Sass variables, the idea should feel familiar.

The input file contains three token sets:

| Set | Purpose |
| --- | --- |
| `base` | Shared values such as color and spacing scales |
| `brand-a` | Semantic tokens for Brand A |
| `brand-b` | Semantic tokens for Brand B |

The commands below split that file into three outputs and resolve the references. For each brand, the base set is available during resolution but excluded from that brand's output.

```bash
# Original Token Transformer CLI: input output sets excludes

# Export the base set.
token-transformer design-tokens.json base.json base

# Resolve Brand A against the base set; export only Brand A.
token-transformer design-tokens.json brand-a.json base,brand-a base

# Resolve Brand B against the base set; export only Brand B.
token-transformer design-tokens.json brand-b.json base,brand-b base
```

These are the commands used in the original demo. You can also store token sets as separate files; the combined input was a choice for this example.

```text
/input
  design-tokens.json   # Original token sets
  base.json           # Resolved base tokens
  brand-a.json        # Resolved Brand A tokens
  brand-b.json        # Resolved Brand B tokens
```

<div id="using-style-dictionary" class="anchor-alias" aria-hidden="true"></div>

### Build the styles with Style Dictionary

Style Dictionary takes token definitions and generates platform-specific outputs. This demo produces CSS, with a custom transform that converts typography sizes from pixels to rems.

The [build script](https://github.com/nyan-matt/token-demo-src/blob/main/build.js) defines the output format, applies the transforms, and generates three files:

```text
/output
  base.css
  brand-a.css
  brand-b.css
```

Keeping the brand outputs separate lets the component switch themes without changing its structure.

<div id="creating-a-github-action-for-our-token-pipeline" class="anchor-alias" aria-hidden="true"></div>

### Automate the token build

The [build-tokens.yml workflow](https://github.com/nyan-matt/token-demo-src/blob/main/.github/workflows/build-tokens.yml) connects these steps. Its `build_tokens` job checks out the repository, installs dependencies, runs the transforms, and commits the generated CSS.

At this point, we have a useful bridge: designers can update tokens in their design tool, and developers can consume versioned CSS without copying values from a Figma file.

There's one more connection to make. A second job, `copy_tokens`, copies the generated CSS into the repository containing our component and Storybook code.

<div id="integrating-design-tokens-with-code-components" class="anchor-alias" aria-hidden="true"></div>

## 3. Apply the tokens to a component

<div id="creating-a-stencil-component" class="anchor-alias" aria-hidden="true"></div>

### Create a Stencil button

I chose [Stencil](https://stenciljs.com/) to explore web components in a small example. It let me build a button that could consume the generated styles. The same pipeline idea could be adapted to another component stack.

The [button implementation](https://github.com/nyan-matt/stencil-storybook-token-demo/blob/main/src/components/my-button/my-button.tsx) follows the Figma design's primary, secondary, and tertiary variants, along with size and state options. Stencil's `@Prop()` decorator exposes configurable properties.

<div id="including-token-based-styles" class="anchor-alias" aria-hidden="true"></div>

### Connect the styles

The component builds its class names from the active properties:

```tsx
render() {
  return <button class={this.getCssClassMap()} onClick={this.handleClick.bind(this)}>{this.label}</button>;
}

getCssClassMap() {
  return classNames(
    'button',
    this.size && `button--size-${this.size}`,
    this.variant && `button--variant-${this.variant}`,
    this.disabled && `button--disabled`
  );
}
```

Those classes reference the generated CSS variables:

```css
.button.button--size-large {
  font-size: var(--button-typography-lg-font-size);
  height: var(--button-height-lg);
  font-weight: var(--button-typography-lg-font-weight);
}
```

The connection is explicit: changing a token changes the value consumed by the component. Behavior and markup still belong to the component implementation.

<div id="finding-the-right-token-specificity" class="anchor-alias" aria-hidden="true"></div>

### Choose the right level of token detail

I used component-specific names such as `button-height-lg` to make the example easy to follow. That decision gets more complicated as a library grows. Component tokens provide fine control, but they also create more names and relationships to maintain.

I wouldn't treat this demo's naming scheme as a recommendation for a full system. For a deeper look, Nathan Curtis covers [token naming](https://medium.com/eightshapes-llc/naming-tokens-in-design-systems-9e86c7444676), and Nate Baldwin discusses the [tradeoffs of component-level tokens](https://medium.com/@NateBaldwin/component-level-design-tokens-are-they-worth-it-d1ae4c6b19d4).

<div id="storybook-integration" class="anchor-alias" aria-hidden="true"></div>

## 4. Review and publish in Storybook

A `my-button.stories.tsx` file defines a template with default values and maps Storybook controls to the button's properties. This makes it possible to inspect variants and states without changing the component code.

A theme switcher in `preview.js` adds a class to an ancestor element. That selects the brand's CSS variable values, so we can review both treatments using the same button.

<figure>
  <video width="100%" muted loop controls playsinline preload="metadata" aria-label="Storybook demonstration of button variants and brand switching">
    <source src="/img/blog-storybook-output.mp4" type="video/mp4" />
    <p><a href="/img/blog-storybook-output.mp4">Watch the Storybook demonstration.</a></p>
  </video>
  <figcaption>Storybook controls let us inspect button variants and switch between the two brands.</figcaption>
</figure>

<div id="automating-again-with-github-actions" class="anchor-alias" aria-hidden="true"></div>

### Publish when the styles change

The [bd-storybook.yml workflow](https://github.com/nyan-matt/stencil-storybook-token-demo/blob/main/.github/workflows/bd-storybook.yml) watches for changes to components, stories, or CSS. When the token pipeline copies updated styles into this repository, the workflow rebuilds the project and publishes Storybook to GitHub Pages.

That closes the loop from a token update to a working example we can inspect.

<div id="summary" class="anchor-alias" aria-hidden="true"></div>
<div id="caveats--inspiration" class="anchor-alias" aria-hidden="true"></div>

## What this experiment demonstrates

The useful result is a repeatable path from design values to code and documentation. The tools each have a clear job, and the repositories make the changes visible along the way.

This is still a proof of concept. Before using the approach across a larger system, I'd revisit the token structure and naming, define how changes are reviewed, and decide how to validate their effect on existing components. Automating a change makes it easier to distribute; we still need to decide whether that change is right.

The experiment draws on work shared by [Michael Mang](https://github.com/michaelmang) and [Jan Six](https://github.com/six7). The [demo resources](#resources-for-this-demo) are available if you'd like to explore the connections for yourself.
