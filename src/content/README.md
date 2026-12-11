# Content Metadata

Blog and work pages are built for every file in their collection, even when an
entry is hidden from indexes. Use these optional fields to control where content
appears without changing its URL.

## About-page GitHub calendar

The About page combines `nyan-matt` and `matthew-rea-tfs` by date, including
private contribution counts exposed by GitHub. Only dates and aggregate counts
are requested; repository names and commit details are not fetched. Both accounts
currently work with the existing token, so no additional token is required.

Set `GITHUB_TOKEN` in your local `.env` and in Netlify's environment variables.
Make it available to **both Builds and Functions** (or all scopes). Account names
default to the two above; override them with `GITHUB_LOGIN` and
`GITHUB_SECONDARY_LOGIN`. `GITHUB_SECONDARY_TOKEN` is optional if the second
account later needs separate access. Never use a `PUBLIC_` prefix for tokens.

Deploy the site once to install `netlify/functions/github-contributions.mts`.
The About page then requests `/.netlify/functions/github-contributions` on load.
Successful combined responses are cached by Netlify's CDN for **86,400 seconds
(24 hours)**. The first request after expiration refreshes the data; there is no
scheduled rebuild or background polling when nobody visits. New deploys can also
invalidate the CDN cache. Failed or incomplete responses are not cached, and the
browser keeps the calendar rendered during the build if refreshing fails.

`npm run dev` serves the same endpoint locally through an Astro integration.
`astro preview` serves only the static build, so the calendar uses its build-time
fallback there. `GITHUB_CONTRIBUTIONS_CACHE_SECONDS` controls only the local/build
file cache (default 86400); `GITHUB_CONTRIBUTIONS_REFRESH=1` bypasses that cache
for builds. Production runtime caching is fixed at 24 hours in the response
handler. Restart the dev server after changing `.env`.

Run `npm run test:github` to check aggregation, error handling, credentials,
date alignment, and response cache headers.

## Shared Editorial Fields

```yaml
archived: false
featuredHome: true
featuredIndex: true
featuredOrder: 10
```

- `archived`: builds the page, but removes it from normal listing surfaces.
- `featuredHome`: controls homepage visibility.
- `featuredIndex`: controls collection index and tag listing visibility.
- `featuredOrder`: lower numbers appear first in the homepage’s “Featured Work.”
  The Work index uses it after `indexOrder`. Blog listings, including the
  homepage’s “Latest Posts,” ignore this field.

The homepage’s “Latest Posts” shows the three newest eligible blog posts by
publication `date`, newest first (with title as a tie-breaker). Set
`featuredHome: true` to include a post or `featuredHome: false` to exclude it.
Archived posts are excluded. `updatedDate` does not change the order.

If `featuredHome` or `featuredIndex` is omitted, the site falls back to the
legacy `featuredpost` value.

## Dates

For blog posts, `date` is the publish date. Use optional `updatedDate` when a
post is materially refreshed. Both dates appear on the article; the original
publish date continues to control chronological listings. Use `featuredimageCredit`
for a plain-text photo attribution beneath the lead image, keeping `description`
focused on the article's subject.

Blog posts can omit `featuredimage` until artwork is available. The article then
opens with its title; cards and social previews use the site's default image.

Keep blog filenames unchanged when editing titles to preserve incoming links.
When changing a heading, preserve its old fragment with an empty
`<div id="previous-heading-id" class="anchor-alias" aria-hidden="true"></div>`
before the replacement section. Main sections use `##`, with `###` for subsections.

For work, `workdate` is the audience-facing project timeframe. Use
`indexOrder` for the Work index and `featuredOrder` for the homepage instead of
adjusting `date`.

## Work categories and presentation

Every work entry must have a `categories` list with one or more disciplines:

- `product-design` — Product Design
- `design-systems` — Design Systems
- `design-engineering` — Design Engineering

The Work index is one curated grid. Lower `indexOrder` numbers appear first,
regardless of category. Entries without `indexOrder` follow the ordered entries,
using `featuredOrder` as their fallback order. Use increments of 10 to leave room
for additions. This order is independent of the homepage.

The filter pills show one discipline at a time and preserve that order. A project
can appear under several filters but appears only once in “All work.” For example,
TokenLink belongs to all three disciplines. Categories also appear on the project
page in the order listed. Category URLs such as `/work/#design-systems` open the
matching filter; browser Back restores the previous filter. With JavaScript off,
the full curated grid remains available and filter controls are hidden.

`projectType` describes the nature of the work independently of its categories:
`case-study` (the default), `concept`, or `experiment`. The label and `workdate`
appear on work cards and the project page. Concept work can belong to Product
Design; a coded tool can belong to Design Systems and Design Engineering.

Use explicit `featuredHome` and `featuredIndex` values for work. Homepage
selection is independent of category, and `featuredOrder` also determines its
order. Keep existing project filenames to preserve URLs. Hidden and archived
entries are still public at their URLs; these settings are not access controls.

## Case-study opening

Add an optional `overview` with three short, plain-text fields. If supplied, all
three are required. They render as a scannable opening above the lead image.
Keep each to one or two sentences; describe only claims supported by the work.
The problem label becomes “Exploration” for personal experiments.

```yaml
categories:
  - design-systems
  - design-engineering
indexOrder: 10
projectType: case-study
featuredHome: false
featuredIndex: true
featuredOrder: 10
workdate: '2024–2026'
overview:
  problem: Describe the user or team problem and the relevant constraint.
  role: State what you personally owned and who you worked with.
  outcome: Describe what changed and the evidence available to support it.
summary: >
  A short context paragraph connecting the opening to the case-study narrative.
continueExploring:
  - entry:
      collection: blog
      id: design-token-automation-from-figma-to-storybook
    reason: A separate experiment connecting shared tokens to working components.
```

The dates and prose above are examples, not a new case study. Do not add an
unfinished example to the work collection: every file in it builds a public page.

`summary` supports Markdown and appears below the lead image. Optional `roles`
adds a longer “My contribution” section when it is needed. `learning` supports
Markdown and appears after the main narrative; include a level-two heading such
as `## Reflection` in that field. Existing `showcase1` and `showcase2` background
images remain supported; use figures in the body when an image needs a caption
or meaningful alternative text.

Use level-two headings (`##`) for main narrative sections, short paragraphs, and
figures beside the decisions they explain. Avoid repeating the overview in each
section. Describe concept outputs, research deliverables, and released outcomes
accurately; distinguish targets from measurements.

```html
<figure>
  <img src="/img/example.jpg" alt="Describe the relevant interface or artifact" loading="lazy" />
  <figcaption>Explain the decision or evidence this image illustrates.</figcaption>
</figure>
```

Wrap two figures in `<div class="figure-pair">` for a pair that stacks on mobile.

### Images with an enlarged view

In MDX, use `ImageFigure` for a captioned image that opens a larger view:

```mdx
import ImageFigure from '../../components/ImageFigure.astro';

<ImageFigure
  src="/img/wrapped-components-lt.png"
  darkSrc="/img/wrapped-components-dk.png"
  title="Wrap corporate components"
  alt="Corporate components are nested inside division-owned wrappers used in product files."
  width={1024}
  height={598}
  caption="Wrappers retained the corporate dependency but added a layer of configuration."
/>
```

Set `width` and `height` to the original image dimensions to reserve its space.
The inline image keeps its proportions and fits the text column (maximum 736px);
override this with `maxWidth={960}` when an image needs more room. `darkSrc` is
optional: omitting it uses `src` in both themes. Both the inline and enlarged
views follow the site's theme toggle. Without JavaScript, the image link still
opens the original file and the image follows the browser's color preference.

The enlarged view fits the image within the viewport without scaling it beyond
its natural size. There is no additional zoom control.
Close the viewer with its Close button, Escape, or a click outside it; focus
returns to the original image link. Keep the key takeaway in the caption so it
remains readable even when the diagram's labels are small.

### Image sequences

Use `ImageSequence` in MDX for labeled steps that swap the image, caption,
heading, and description in one place. Images and tabs use the available article
width (1088px inside the 1120px case-study container); captions and descriptions
are capped at 736px. Images fit inside one shared aspect ratio without cropping.

```mdx
import ImageSequence from '../../components/ImageSequence.astro';

<ImageSequence
  id="product-example"
  label="Explore the product example"
  aspectRatio="3 / 2"
  steps={[
    {
      label: 'Shared foundations',
      title: 'Start from a common baseline',
      image: {
        src: '/img/shared-baseline-lt.png',
        darkSrc: '/img/shared-baseline-dk.png',
        alt: 'Existing, corporate, and division text inputs compared.',
        width: 1024,
        height: 653,
      },
      caption: 'The selected baseline retains corporate visual foundations.',
      description: 'Explain the decision and why it matters to this example.',
    },
    {
      label: 'In practice',
      title: 'Show the pattern in context',
      placeholder: 'Add a product image showing where the pattern is used.',
      description: 'Explain how the shared pattern supports the product.',
    },
  ]}
/>
```

Add, remove, or reorder objects in `steps` to change the tabs. Each step requires
`label` and `title`; `caption` and `description` are optional plain text. Omit
`image` to show a placeholder, with optional `placeholder` guidance. When the
image is ready, add `image.src` and descriptive `image.alt`; `darkSrc`, `width`,
and `height` are optional. Image paths are relative to `static/`, as with other
figures. Dark images follow the site theme toggle.

Give each instance a unique `id` and a descriptive `label` for its tab group.
Set `numbered={false}` for unordered topics. The default aspect ratio is `3 / 2`;
choose one ratio for the whole sequence to keep the image area stable. The
component also reserves the tallest step's copy height to avoid page movement.

Arrow keys move between tabs; Home and End select the first and last. Tab moves
from the selected tab into its panel. Inactive panels cannot receive focus.
With JavaScript disabled, every step appears in reading order with no inactive
controls. The local `/dev/media/` page includes image, theme, and placeholder
examples and is excluded from production builds.

### Hero media

The hero appears after the project overview and before the context paragraph.
Omit `hero` to keep the existing `featuredimage` presentation. To use a Moflo
animation instead, add a `hero` block to the frontmatter of a `.md` or `.mdx`
case study; no component import is needed:

```yaml
featuredimage: /img/work-ds-2.png
featuredimageAlt: Light and dark plate editor components.
cardimage: /img/card-work-ds-1.png
hero:
  type: moflo
  src: /assets/moflo/ds2.moflo.json
  darkSrc: /assets/moflo/ds2-drk.moflo.json
  title: Design system component sticker sheet
  caption: A selection of components from the division design system.
  aspectRatio: '4 / 3'
  autoplay: false
  loop: false
  controls: true
```

`type`, `src`, and a nonempty `title` are required. The other fields map to the
existing `MofloEmbed` props: `darkSrc` follows the site theme, `caption` is centered,
and `aspectRatio` uses a positive `width / height`. Without `darkSrc`, the same
project is used in both themes. Defaults are `16 / 9`, `autoplay: false`,
`loop: false`, and `controls: true`. Use YAML booleans, not quoted strings.
`controls: false` selects the viewer's minimal Play/Pause control.

Hero embeds load eagerly; `loading` is handled by the template rather than
configured in YAML. Playback, theme changes, and reduced-motion behavior use the
same Moflo viewer as narrative embeds. Local development still requires the
Moflo viewer (`npm run dev:moflo`); production uses the hosted viewer.

Keep `featuredimage` for social previews and as the image used when `hero` is
removed. `cardimage` remains the independent work-card thumbnail, falling back
to `featuredimage`. Neither is an automatic fallback for an unavailable viewer.
Unknown hero fields and unsupported types fail content validation. Moflo is the
first supported hero type; ImageSequence remains available in the narrative.

#### Static featured image

The work detail page displays `featuredimage` at the article width, with its
height following the original image proportions. The full image stays visible
at every viewport width; it is not cropped or stretched to fill a banner.
Local image dimensions are read at build time to reserve space before loading.

Use `featuredimageAlt` to describe a meaningful image:

```yaml
featuredimage: /img/work-ds-2.png
featuredimageAlt: Light and dark versions of a qPCR plate editor component in the design-system library.
```

Omit the alt field or leave it empty for a decorative image. For a shorter lead
image, compose and export a wider image, such as 16:9. `cardimage` continues to
control the cropped thumbnail on listing pages independently.

### Decorative image breaks

Use `showcase1` (after the introduction) or `showcase2` (after the narrative)
sparingly for atmospheric images that do not need a caption or alternative text.
Keep interface details and research evidence in regular figures.

```yaml
showcase1:
  backgroundimage: /img/featured-work-workshop-1.jpg
  height: 400
  fullWidth: true
  fixed: true
```

`fullWidth: true` extends the image to the page edges; omission keeps it within
the article. `height` is the maximum height in pixels, with a smaller treatment
on narrow screens. `fixed: true` enables a fixed background on larger screens
with a fine pointer and hover support. Mobile and reduced-motion preferences
use a normally scrolling background. Both options default to off.

## Continue exploring

Both work and blog entries support `continueExploring`, an optional ordered list
of up to three recommendations. Choose the next useful read explicitly; tags do
not generate recommendations. Mix work and blog entries in the same list:

```yaml
continueExploring:
  - entry:
      collection: work
      id: tokenlink
    reason: How I designed and built a workspace for managing design tokens.
  - entry:
      collection: blog
      id: supporting-high-density-enterprise-uis
    reason: A closer look at supporting density in enterprise applications.
```

Use the filename without `.md` or `.mdx` for `id`. `reason` is optional, plain
text that explains the connection from this page. When omitted, the card uses
the destination's description. Titles, images, and content-type labels come
from the destination automatically.

The section appears before tags and preserves the configured order. References
are resolved during the build; a missing entry produces an error. Only entries
visible on their collection index are displayed. Self-links and duplicate
destinations are omitted, as is the section when there are no visible results.
Recommendations are directional; a link does not automatically add a reciprocal
recommendation on the destination page.

Existing work entries can keep their `relatedPosts` lists. When
`continueExploring` is absent, those blog references appear in the new section
using their existing descriptions and order. An explicit `continueExploring`
list takes precedence; use `continueExploring: []` to hide recommendations,
including the legacy selections.

## Moflo and video embeds

Use `.mdx` for entries that include components. Renaming `example.md` to
`example.mdx` preserves its `/work/example/` URL and frontmatter. Convert any HTML
comments (`<!-- ... -->`) to MDX comments (`{/* ... */}`). The design-system draft
is already MDX and includes the imports below.

Place these imports after the frontmatter, then use either component wherever
the clip belongs in the narrative:

```mdx
import MofloEmbed from '../../components/MofloEmbed.astro';
import VideoEmbed from '../../components/VideoEmbed.astro';

<MofloEmbed
  src="/assets/moflo/component-library.moflo.json"
  title="Exploring the component library"
  caption="Variants support different information densities."
  aspectRatio="16 / 9"
/>

<VideoEmbed
  src="/video/component-library.mp4"
  poster="/img/component-library-poster.jpg"
  title="Exploring the component library"
  caption="Variants support different information densities."
/>
```

Both players share responsive figure styling and optional plain-text captions.
The `title` is required as the player's accessible name. Both start paused and
play once by default. Add `autoplay` and/or `loop` for a motion demonstration.
For example, `<MofloEmbed src="..." title="..." autoplay loop />`.

- **Moflo:** save exports in `static/assets/moflo/`. Set `aspectRatio` to match
  the project (`16 / 9`, `9 / 16`, `1 / 1`, or `4 / 3`). Loading is lazy by
  default; use `loading="eager"` for an above-the-fold clip. `controls={false}`
  selects Moflo's minimal Play/Pause control. The viewer honors reduced motion
  and pauses offscreen. Published JSON includes the project's embedded media;
  use MP4 when publishing only the rendered result is preferable.
- **MP4:** save videos in `static/video/` and posters in `static/img/`. The player
  keeps the video's natural proportions unless you supply `aspectRatio`; it
  contains the image without cropping. Native controls remain available, and
  `preload` defaults to `metadata` (`none` and `auto` are also supported).
  Autoplay forces muted playback and is suppressed for reduced motion. You can
  also request `muted` independently. For spoken content, add a `<track>` child
  with `kind="captions"`, `src`, `srclang`, and `label`.

### Light and dark media

Both components accept an optional `darkSrc`. `src` is the light-mode source
and the fallback for both themes when `darkSrc` is omitted. The components read
the site's `data-theme` on first load and follow the theme toggle. Only the
selected media source is assigned and loaded; a dark initial theme does not
first download the light variant.

```mdx
<MofloEmbed
  src="/assets/moflo/demo-light.moflo.json"
  darkSrc="/assets/moflo/demo-dark.moflo.json"
  title="Component library demonstration"
/>

<VideoEmbed
  src="/video/demo-light.mp4"
  darkSrc="/video/demo-dark.mp4"
  poster="/img/demo-light.jpg"
  darkPoster="/img/demo-dark.jpg"
  title="Component library demonstration"
/>
```

`darkPoster` is optional and independent of `darkSrc`; without it, MP4s use
`poster` in both themes. Changing only the poster does not restart the video.
If the selected source stays the same, a theme change does not reload either
player. Switching to a different source starts it from the beginning. MP4s
preserve whether they were playing or paused; Moflo reopens using its configured
`autoplay` option. Autoplay still honors reduced-motion preferences.

With JavaScript disabled, single-source videos keep native playback; themed
videos provide a link to the default source.

### Preview Moflo locally without deploying

Keep the normal portfolio dev server running, then in a second terminal run:

```sh
npm run dev:moflo
```

This starts the viewer from the sibling `../ui-studio-shots` checkout on
`http://localhost:5187`. Its dependencies must already be installed. For a
different source location, run:

```sh
npm run dev:moflo -- /absolute/path/to/ui-studio-shots
```

If that checkout is already serving port 5187, use the existing process. For a
viewer on another port, set `PUBLIC_MOFLO_DEV_VIEWER_URL` in `.env.local` and
restart the portfolio dev server; see `.env.example`.

Visit `/dev/media/` on the portfolio server (currently
`http://localhost:4322/dev/media/`) to check both players. This sandbox is omitted
from production builds. It uses a small text-only Moflo example and an existing
MP4. The local viewer fetches project files directly from the portfolio dev
server, whose existing CORS policy permits localhost origins.

Export your own `.moflo.json` into `static/assets/moflo/`, reference it from an MDX
case study, and refresh the page after replacing the export. This reads the saved
export, not unsaved changes in the Moflo editor. If an iframe cannot connect,
check that the local viewer process is still running.

Production builds, including `astro preview`, always use
`https://moflo.design/viewer/`; the local viewer override is development-only.
The project URL resolves against the page's actual host, including Netlify deploy
previews. The Netlify rule for `/assets/moflo/*` permits the hosted viewer to fetch
those files. Local authoring should use `astro dev`, since an HTTPS viewer cannot
load project JSON over HTTP.
