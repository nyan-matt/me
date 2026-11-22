# Moflo and TokenLink — editorial review notes

Drafted November 15, 2026 from the supplied local repositories and Matthew's description of both projects as side projects. These notes are outside the site's content collections.

## Review locations and publication behavior

- Moflo: `src/content/work/moflo.mdx`, preview at `/work/moflo/`.
- TokenLink: `src/content/work/tokenlink.mdx`, preview at `/work/tokenlink/`.
- Both use `featuredHome: false`. Moflo also uses `featuredIndex: false` while its copy is reviewed. TokenLink uses `featuredIndex: true` and appears under Design Systems & Tooling on the work page and in its tag listings.
- These flags do not prevent a page from being built or accessed directly. Both pages will be included in a future site deployment. No deployment was performed for these drafts.
- Project dates are omitted until confirmed. No audience size, adoption, revenue, research findings, or time savings have been inferred.

## Editorial framing to confirm

Matthew confirmed the origin of both projects during drafting:

- TokenLink began with frustration managing token files in constrained embedded Figma plugin dialogs. Direct CSS-variable export also brought work previously done through Style Dictionary and other tooling into one application.
- After an alpha TokenLink build, Matthew struggled to find a tool for making engaging product pieces for its marketing site. That prompted Moflo.

The opening problem statements now use this account. The detailed design rationales interpret the implemented workflows and remain proposed framing, not evidence of user interviews, comparative studies, or the chronology of individual decisions.

For each project, confirm:

1. Roughly when did each project start?
2. What did Matthew personally own? Were there collaborators, existing foundations, or AI-assisted development contributions worth describing?
3. Which difficult decision or iteration best represents the work? What changed after trying it?
4. Who has used the product, and what feedback or outcomes can be supported?

Moflo's personal use for product animations and highlight reels was explicitly provided by Matthew and is demonstrated by the existing enterprise-design-system embed. TokenLink's draft describes working capabilities, not demonstrated adoption or effectiveness.

## Moflo evidence

Source repository: `/Users/matthewrea/Documents/www/ui-studio-shots`.

| Draft claim | Supporting local source |
| --- | --- |
| Scenes, camera keyframes, contextual controls, separate entrances, undo, media replacement | `README.md`; current editor inspected at localhost:5187 |
| Browser autosave, portable project files, shared embedded media | `README.md`, `docs/project-format.md` |
| Frame-by-frame versus real-time export selection | `src/exportPlan.ts`, `docs/export-validation/README.md` |
| 30/60 fps timestamps and deliberately stalled rendering | `docs/export-validation/frame-export/REPORT.md`, September 12, 2026 historical acceptance run |
| Standalone viewer, shared renderer, playback controls, reduced motion, visibility suspension | `docs/viewer.md`, `src/Viewer.tsx`, `src/ProjectPlayer.tsx` |
| Existing portfolio use | Portfolio `src/content/work/enterprise-design-system.mdx` and `static/assets/moflo/ds2*.moflo.json` |

The export findings are reported as a historical local validation run. The underlying product test suites were not rerun for this writing task. No generalized rendering-speed or cross-device guarantee is claimed.

Image: `static/img/moflo/studio.png` is a fresh capture of the local editor with the bundled color-swatches demo. The inline example reuses the portfolio's existing light/dark Moflo projects.

Potential improvements: a representative product clip as the opening visual; an example of an earlier editing interaction and its revision; one direct account of how using Moflo on the portfolio changed the product.

## TokenLink evidence

Source repository: `/Users/matthewrea/Documents/www/design-token-manager`.

| Draft claim | Supporting local source |
| --- | --- |
| Table/details editing, authored and resolved values, dependency graph, themed mode comparison | `apps/docs/src/content/pages/features/token-editor.md`, `apps/app/src/components/tokens/TokenDetails.tsx` |
| Theme-aware lookup and broken-reference behavior | `apps/docs/src/content/pages/concepts/aliases.md`, `features/import-export.md`, `apps/app/src/components/__tests__/ThemeAwareTokenResolution.test.ts` |
| Single File versus Multi-File models and distinct reference rules | `apps/docs/src/content/pages/getting-started/single-file-vs-multi-file.md`, `features/multi-file-compositions.md` |
| CSS/SCSS/JSON output, reports, editable composition bundles | `apps/docs/src/content/pages/features/import-export.md`, `reference/export-targets.md` |
| Style Guides are for Single File projects only | `apps/docs/src/content/pages/features/style-guides.md` |
| Experimental one-way Figma import creates a composition | `apps/docs/src/content/pages/features/figma-seed-import.md`, `apps/app/src/components/dialogs/FigmaSeedImportDialog.tsx` |
| Browser-local library, desktop files, stale-save protection | `apps/docs/src/content/pages/faq.md`, `apps/app/src/features/workspace/tokenRepository.ts`, `__tests__/browserTokenRepository.test.ts` |

The current docs include uncommitted edits in the supplied repository. They were treated as current working context and cross-checked against relevant implementation files. Older `PROJECT_CONTEXT.md` and root README passages describe earlier file locations and Figma import behavior; the draft follows the current implementation and feature documentation instead. Source repositories were not edited.

The original images were copied from `apps/docs/public/docs-images/` into `static/img/tokenlink/`. Matthew subsequently supplied the overlapping light/dark lead image and a four-step foundations sequence. The older export image still uses an `e2e-theme-aware.json` fixture name.

Potential improvements: an export warning and its repair; a concrete account of a project managed with TokenLink; feedback from another user.

## TokenLink outline revision — November 18, 2026

The revised draft follows Matthew's headings and comments, retaining his new image sequences and expanding the case study around decisions and tradeoffs. An **Editing and state** subsection addresses the update/persistence concerns in his challenge list. Image descriptions now match his replacement screenshots.

Matthew's outline supplies the personal experience with plugin performance, the shift toward code, the early AI-assisted proof of concept, the move from manual checks to unit and end-to-end tests, open-beta status, and personal use. Implementation evidence supports the behavior; detailed first-person reasoning remains draft language for Matthew to refine.

Additional evidence:

| Decision or example | Local source in design-token-manager |
| --- | --- |
| Presets as small examples and full starters; read-only source vs working copy | `apps/docs/src/content/pages/features/presets.md`, `apps/app/src/data/`, `e2e/tests/token-workflows.spec.ts` |
| Same-set precedence, fixed theme context, diagnostics, and per-theme exports | `RESOLUTION_RULES.md`, `apps/app/src/features/tokens/ThemeAwareTokenResolution.ts` |
| Type interpretation separated from source preservation | `apps/app/src/components/tokens/typeUtils.ts`, `apps/app/src/features/tokens/flattenTokens.ts`, `applyChanges.ts`, `keyStyle.ts` |
| Pure token operations and reusable reference analysis | `TOKEN_CORE_ARCHITECTURE.md`, `apps/app/src/features/tokens/core/` |
| Revision-aware saves, preservation of edits during saves, two-tab conflicts | `WORKSPACE_ARCHITECTURE.md`, `e2e/tests/workspace-sessions.spec.ts` |
| Mixed-key-style regression and full document preservation checks | `RESOLUTION_RULES.md`, `apps/app/src/features/tokens/__tests__/projectRoundTrip.test.ts`, `e2e/tests/token-core.spec.ts` |
| Composition setup, preview, module edits, and real export workflows | `e2e/tests/composition-workflows.spec.ts` |
| Marketing, docs, and app as separate build surfaces | `package.json`, `apps/marketing/src/pages/MarketingHomePage.tsx`, `apps/docs/src/content/pages/` |

External references checked:

- [DTCG Resolver Module 2025.10](https://www.designtokens.org/tr/2025.10/resolver/): the public draft now links to the published version instead of the moving preview URL from the outline. TokenLink's composition structure is described as informed by the resolver work, not as a claim of full conformance. The local implementation uses its own manifest contract.
- [Figma VariableResolvedDataType](https://developers.figma.com/docs/plugins/api/VariableResolvedDataType/): current docs include easing and timing alongside boolean, color, float, and string. The case study therefore does not repeat the outline's universal “only four types” claim. It describes the scope and limitations of TokenLink's importer and Matthew's experience instead. It also avoids a blanket claim that Figma has no expression support.

Suggested personal details to add during review:

1. A specific point when you decided to invest in compositions, and the intended project or audience that made that worthwhile.
2. What you initially considered for Figma round-trip support and what convinced you to narrow it to one-way import.
3. How AI assistance and your own design, review, and debugging responsibilities changed as the proof of concept matured.
4. One recent token task you completed with the beta and a concrete lesson from using it yourself or observing someone else.

The product's test files and historical verification reports were inspected for this writing task; its test suites were not rerun. No test totals, performance improvements, adoption metrics, or user-study results have been added to the public narrative.
