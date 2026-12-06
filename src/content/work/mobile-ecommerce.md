---
templateKey: work-post
title: Mobile eCommerce Web Application
date: 2016-12-31T15:04:10.000Z
description: Delivering mobile commerce for APAC customers during a broader platform migration.
workdate: '2016'
categories:
  - product-design
  - design-engineering
indexOrder: 60
projectType: case-study
featuredHome: false
featuredIndex: true
featuredOrder: 30
featuredimage: /img/work-banner-mobile-ecom-2.png
cardimage: /img/card-work-mobile-ecom.png
cardcolor: '#F2C750'
overview:
  problem: The existing mobile experience offered limited search, while long-distance requests slowed the site for APAC customers.
  role: I led UX designers and front-end developers through scope, design, development, and launch, coordinating with business, QA, and back-end teams.
  outcome: The application launched in selected APAC markets in 2016. We met the one-second broadband load-time target in many circumstances and tested the new platform in a live setting.
summary: >
  Sigma-Aldrich / MilliporeSigma was moving from a monolithic ecommerce platform to a service-oriented architecture. A mobile release for selected Asia Pacific markets gave us a contained way to exercise the new platform while expanding the existing mobile experience.
relatedPosts:
  - performance-is-part-of-ux
  - lighthouse-mobile-performance-scores
learning: |
  ## What I took forward

  The release exposed gaps in our architecture and ways of working before the organization took on larger migrations. It also delivered a more capable mobile experience.

  The important limitation was how the project began: it was primarily an internal platform exercise, without dedicated research into APAC mobile users. Delivering the agreed scope did not establish that we had chosen the most valuable problems for those customers. That distinction matters when assessing the result.
continueExploring:
  - entry:
      collection: work
      id: pharma-sample-testing-extranet
    reason: "Another project where I led UX and front-end development through a complex platform modernization."
  - entry:
      collection: blog
      id: performance-is-part-of-ux
    reason: "Why loading speed belongs in design decisions and release priorities."
  - entry:
      collection: blog
      id: lighthouse-mobile-performance-scores
    reason: "A historical comparison of mobile commerce performance, with context for interpreting audit scores."
tags:
  - product design
  - mobile
  - ecommerce
  - performance
  - React
  - PWA
  - API
  - app
  - react
---
## Define a release the organization could support

The legacy platform had accumulated hundreds of features, including country- and organization-specific behavior. Reproducing everything would have made a focused mobile release impractical.

We scoped a baseline experience around accounts, product search and filtering, product documentation, purchasing, order tracking, and recommendations. A Cordova wrapper also added barcode scanning.

The rollout depended on a parallel ERP upgrade. We targeted APAC countries already using the new ERP, including China, Singapore, South Korea, and India.

## Design with incomplete research and evolving standards

The schedule did not include dedicated research with APAC mobile users. We drew on existing desktop research, analytics, qualitative feedback, journey maps, and personas, supplemented by feedback from business partners in the target countries. These sources informed decisions but left gaps in our understanding of regional mobile use.

At the same time, an acquisition had introduced a new brand identity without an established digital design system. We translated the available branding into mobile patterns with room for later adaptation.

<figure>
  <img src="/img/featured-work-mobile-headers.png" alt="A selection of header and navigation designs for the mobile commerce application" loading="lazy" />
  <figcaption>The mobile interface incorporated the new brand while digital standards were still taking shape.</figcaption>
</figure>

## Treat performance as part of the experience

APAC requests to the legacy platform often traveled back to North America. In the new architecture, most data was served from local data centers; some transactional requests still depended on ERP systems in North America or Europe.

Our target was a load time of one second or less on broadband, which we achieved in many circumstances. Front-end improvements included JavaScript splitting, request preloading, service-worker caching, and Brotli compression.

<figure>
  <img src="/img/card-work-lighthouse-ecom-2.png" alt="Historical Lighthouse audit for the mobile ecommerce application" loading="lazy" />
  <figcaption>A development-era audit using simulated slow 4G and CPU slowdown. These conditions differ from the broadband load-time target.</figcaption>
</figure>

The audit also exposed unfinished accessibility fixes. Search indexing was intentionally blocked at the digital marketing team's request. The scores are a record of that release, rather than a current benchmark.

## Coordinate the interface and its services

Our front-end team worked with UX, QA, operations, functional analysts, and several back-end teams. I helped define scope, manage the backlog, and advocate for APIs that supported the experience while remaining reusable across interfaces.

The application used React with server-side rendering, Redux, and a GraphQL layer over Java services. React Intl supported localization, with Jest and Enzyme used for testing.

<figure>
  <video src="/img/mobile-ecom-2x.mov" controls preload="metadata" aria-label="Demonstration of the mobile ecommerce application at twice normal speed" width="320"></video>
  <figcaption>A demonstration of the mobile application, played at twice normal speed.</figcaption>
</figure>

<figure>
  <img src="/img/featured-work-ecom-mobile-2.png" alt="Screens from the mobile ecommerce application" loading="lazy" />
  <figcaption>Selected screens from the released mobile experience.</figcaption>
</figure>
