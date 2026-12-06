---
templateKey: work-post
title: Marvel API React
date: 2016-05-01T23:39:48.643Z
description: An early React experiment connecting characters, comics, and series through a public API.
workdate: '2017'
categories:
  - design-engineering
indexOrder: 80
projectType: experiment
featuredHome: false
featuredIndex: true
featuredOrder: 90
featuredimage: /img/work-banner-marvel.png
cardimage: /img/card-work-marvel.png
cardcolor: '#62A0A5'
overview:
  problem: Learn the React patterns our development team had adopted by building a browse-and-search interface over a public API.
  role: I built the personal project, using Bootstrap as the visual foundation with limited customization.
  outcome: A working exploration of client-side fetching, local state, and navigation between related resources. It remained an untested learning prototype.
summary: >
  Marvel's public API provided connected resources and imagery for a hands-on React exercise. The project focused on understanding the implementation patterns behind an interactive interface.
relatedPosts:
  - what-should-ux-designers-know-about-development
learning: |
  ## What I learned

  Building with the same framework as our development team gave me practical experience with data fetching, state, and component boundaries. The result was intentionally limited: it used a mostly standard visual foundation and had no automated tests.
continueExploring:
  - entry:
      collection: work
      id: next-bookshelf
    reason: "Another React prototype, extending the exploration to data entry, authentication, and themes."
  - entry:
      collection: work
      id: tokenlink
    reason: "A later application bringing product design and front-end development together in a dedicated token-management workspace."
  - entry:
      collection: blog
      id: what-should-ux-designers-know-about-development
    reason: "Why understanding development can help designers ask better questions and collaborate more effectively."
tags:
  - React
  - API
  - prototyping
  - Netlify
---
## Make the relationships browsable

The API exposed characters, comics, and series, along with relationships between them. I used two main layouts: a search-and-results page and a detail page.

From a character, someone could explore related comics and series. From a comic, they could follow its characters or series. This made the data relationships a useful interface problem to work through.

<figure>
  <img src="/img/card-work-marvel-desktop.gif" alt="Animated demonstration of search and browsing on desktop" loading="lazy" />
  <figcaption>Searching and exploring the connected Marvel resources.</figcaption>
</figure>

## Work through the React patterns of the time

The project used Create React App, custom-react-scripts, and Bootstrap. Class-based container components fetched data and passed it to presentation components, with local state holding the results.

The structure was more elaborate than this small application needed, but it gave me experience with a pattern used by our team. The app was deployed on Netlify.

<figure>
  <img src="/img/card-work-marvel-mobile-2.gif" alt="Animated demonstration of the Marvel interface on mobile" loading="lazy" />
  <figcaption>The browse-and-detail pattern on a smaller screen.</figcaption>
</figure>

[Original demo](https://journalist-machinery-28864.netlify.app/) · [Source code](https://github.com/nyan-matt/marvel-api-react)
