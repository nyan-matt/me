---
templateKey: work-post
title: Next Bookshelf Prototype
date: 2020-07-08T00:00:00.000Z
description: A personal prototype exploring book collections, theming, and a serverless application stack.
workdate: '2020'
categories:
  - design-engineering
indexOrder: 90
projectType: experiment
featuredHome: false
featuredIndex: true
featuredOrder: 10
featuredimage: /img/work-banner-next-books.png
cardimage: /img/work-banner-next-books.png
cardcolor: '#F95C2B'
overview:
  problem: Use a small book-collection application to learn Next.js, React hooks, and serverless data services through a working interface.
  role: I designed, developed, and deployed the prototype during 1904labs innovation hours.
  outcome: A deployed prototype connected book pages, data entry, authentication, and light and dark themes. Editing, sharing, and accessibility work remained incomplete.
summary: >
  This is the original 2020 Bookshelf experiment. It gave me a practical way to explore a new stack through familiar book-collection tasks, with enough interaction and data modeling to go beyond a static demo.
relatedPosts:
  - what-should-ux-designers-know-about-development
learning: |
  ## What I learned

  Working across interface design, data, authentication, and deployment exposed problems that isolated component exercises would not. Theme contrast and session behavior were particularly useful reminders that a functioning prototype still needs careful refinement.

  The original version left editing and deletion, shared bookshelves, search, testing, and accessibility improvements on the backlog.
continueExploring:
  - entry:
      collection: work
      id: tokenlink
    reason: "A later application tackling more complex editing, relationships, and data structures."
  - entry:
      collection: blog
      id: site-redesign-moving-to-jamstack-using-gatsby-netlify-and-netlify-cms
    reason: "An earlier portfolio rebuild exploring another React framework, content workflows, and deployment."
  - entry:
      collection: blog
      id: what-should-ux-designers-know-about-development
    reason: "How understanding development can improve the questions and decisions designers bring to a project."
tags:
  - Next.js
  - React
  - GraphQL
  - Tailwind
  - prototyping
  - JAMstack
  - Vercel
  - FaunaDB
  - Auth0
---
## Keep the product scope small enough to learn

The idea was inspired by rebuilding a simple CRUD application with different front-end tools. I chose books as the content and limited the interface to a landing page, bookshelf, book details, an add-book form, and an about page.

[Original prototype](https://book-next-gql.now.sh/)

## Explore light and dark themes

I added a theme toggle and worked through the same layouts in both palettes. Maintaining useful contrast was harder than choosing colors in isolation, and some contrast issues remained unresolved in this version. The illustrations came from [unDraw](https://undraw.co), with small modifications.

<div class="figure-pair">
  <figure>
    <img src="/img/card-next-home-dark.jpg" alt="Bookshelf prototype landing page in dark mode" loading="lazy" />
    <figcaption>Dark theme.</figcaption>
  </figure>
  <figure>
    <img src="/img/card-next-home-light.jpg" alt="Bookshelf prototype landing page in light mode" loading="lazy" />
    <figcaption>Light theme.</figcaption>
  </figure>
</div>

<figure>
  <img src="/img/card-next-mobile.jpg" alt="The Bookshelf prototype across several mobile screens" loading="lazy" />
  <figcaption>The small set of page types adapted to mobile screens.</figcaption>
</figure>

## Learn through implementation choices

- **Next.js and Vercel:** explored routing, rendering, and deployments triggered by repository changes.
- **FaunaDB and GraphQL:** used a schema-led approach to data modeling after struggling with the initial Hasura setup.
- **Tailwind:** replaced an early Theme UI implementation when its components did not fit the interface I wanted.
- **Auth0 and react-use-auth:** added authentication, but encountered a session issue when Chrome blocked third-party cookies.

These choices describe the stack used for the original experiment. The authentication issue and unfinished features were part of what remained to resolve.
