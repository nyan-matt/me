---
templateKey: work-post
title: Seven Habits PWA
date: 2013-04-01T00:00:00.000Z
description: A personal reference app exploring offline access and a lightweight publishing workflow.
workdate: '2019'
categories:
  - design-engineering
projectType: experiment
featuredHome: false
featuredIndex: false
featuredOrder: 80
featuredimage: /img/work-banner-7-habits.png
cardimage: /img/card-work-7habits.png
cardcolor: '#5BB75B'
overview:
  problem: Create a quick way to recall the Seven Habits while exploring static site generation and offline access.
  role: I designed and built the application during 1904labs innovation hours, focusing on Gatsby and Netlify.
  outcome: A personal reference app with offline support and a CMS workflow for adding examples. The experience informed a later rebuild of my portfolio.
summary: >
  The Seven Habits of Highly Effective People served as the company handbook at 1904labs. I wanted a quick reference that connected each habit number to its central idea and doubled as a small progressive web app experiment.
relatedPosts:
  - site-redesign-moving-to-jamstack-using-gatsby-netlify-and-netlify-cms
learning: |
  ## What I learned

  At the time of the original write-up, I used the app regularly. The contribution features saw less use, but building them taught me how a static site could support a publishing workflow. The experience with Gatsby and Netlify subsequently informed my portfolio rebuild.
continueExploring:
  - entry:
      collection: blog
      id: site-redesign-moving-to-jamstack-using-gatsby-netlify-and-netlify-cms
    reason: "How I applied what I explored with Gatsby and Netlify to an earlier portfolio rebuild."
  - entry:
      collection: work
      id: next-bookshelf
    reason: "Another small prototype using innovation time to explore application development."
tags:
  - Gatsby
  - Netlify
  - React
  - PWA
  - JAMstack
  - 7 Habits
---
## Design for quick recall

The interface let me jump to a habit or move through the set like flashcards. I kept the presentation simple and used the company's colors and visual elements in case colleagues also found it useful.

The app supported offline use through a service worker. Gatsby generated the pages, with Netlify handling builds and deployment.

<figure>
  <img src="/img/card-work-7habits-lighthouse.png" alt="Historical Lighthouse audit for the Seven Habits application" loading="lazy" />
  <figcaption>An audit captured during development, using simulated slow 4G and CPU slowdown.</figcaption>
</figure>

## Make room for examples from everyday work

I initially expected the content to stay small and static. During development, I added a way for nontechnical contributors to publish examples tagged with a habit, so those posts could appear alongside the core idea.

Netlify CMS provided an editing interface backed by content in the repository. Collection definitions mapped the content fields to forms for contributors.

<div class="figure-pair">
  <figure>
    <img src="/img/card-work-7habits-cms-1.jpg" alt="Content collections in the Netlify CMS interface" loading="lazy" />
  </figure>
  <figure>
    <img src="/img/card-work-7habits-cms-2.jpg" alt="Editing a page through Netlify CMS" loading="lazy" />
  </figure>
</div>

[Source code](https://github.com/nyan-matt/seven-habits-gatsby-netlify)
