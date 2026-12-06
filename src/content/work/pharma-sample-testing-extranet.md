---
templateKey: work-post
title: Pharma Testing Service Portal
date: 2019-02-01T23:39:48.643Z
description: Redesigning complex sample submissions around the way customers work.
workdate: '2015–2016'
categories:
  - product-design
  - design-engineering
indexOrder: 40
projectType: case-study
featuredHome: false
featuredIndex: true
featuredOrder: 10
featuredimage: /img/work-banner-inet-2.png
cardimage: /img/card-work-inet-1.png
cardcolor: '#1582AA'
overview:
  problem: Customers faced lengthy, rigid submission forms that could block progress or lose work when information was incomplete.
  role: I led UX and front-end development through discovery, design, delivery, and subsequent releases.
  outcome: The redesigned portal supported incremental submissions, draft autosave, and clearer validation. Customer feedback highlighted both autosave and error correction.
summary: >
  BioReliance's iNet portal connects customers and project managers throughout biological and toxicology testing, from ordering assays and submitting samples to tracking studies and sharing results. We redesigned that experience while replacing the underlying application architecture.
relatedPosts:
  - identifying-gaps-in-ux-from-organizational-misalignment
  - what-should-ux-designers-know-about-development
learning: |
  ## What changed

  Customer feedback gave us concrete evidence that the submission changes addressed frustrating parts of the previous experience. Internal stakeholders also reported a positive reception; one sales representative questioned whether a planned customer training visit was still necessary after using the new portal.

  The project established a platform foundation the organization continued to use. It also reinforced the importance of designing workflows and service boundaries together: our prototypes exposed relationships that were missing from the legacy system's documentation.
continueExploring:
  - entry:
      collection: work
      id: user-research-private
    reason: "Another modernization effort that began by understanding the work surrounding an aging application."
  - entry:
      collection: blog
      id: identifying-gaps-in-ux-from-organizational-misalignment
    reason: "Why problems that cross systems and teams need a broader view of the customer journey."
  - entry:
      collection: blog
      id: what-should-ux-designers-know-about-development
    reason: "How understanding implementation helps designers work through constraints with development teams."
tags:
  - product design
  - user research
  - complex workflows
  - React
  - GraphQL
  - Axure
  - SPA
---
## Understanding an undocumented workflow

Testing and sample submissions involved complex configurations, regulatory requirements, and processes that were not fully documented. I worked with business owners and our UX team to understand where customers and internal staff encountered friction.

Stakeholder workshops and research with internal BioReliance users drove discovery. Internal users often acted as proxies for customers during this phase; we also tested designs with external users.

We captured screens and flows in an interactive Axure prototype. It became a shared reference for business stakeholders and engineers to discuss requirements, uncover dependencies, and agree on what to build.

## Let customers build a submission over time

The old workflow could require hundreds of fields across multiple steps. Customers did not always have every detail ready, yet the system could prevent them from starting or put work at risk once they began.

We redesigned the workflow around the information customers had available:

- **Incremental entry:** customers could assemble a submission over time.
- **Draft autosave:** work was preserved as information was entered.
- **Actionable validation:** clear messages and visual cues identified corrections needed before submission.

I worked with the back-end team to make validation understandable across a large, multi-step form. The aim was to preserve the necessary checks while helping customers find and resolve problems.

> “One feature that is quite helpful is the fact that it AutoSaves as a draft during entry. I had the former iNet time out on me quite often which led me to have to re-enter many times.”
>
> — Catalent customer

<figure>
  <img src="/img/card-work-inet-desktop-1.jpg" alt="The redesigned iNet portal shown on a laptop" loading="lazy" />
  <figcaption>The portal brings submissions, study information, and project coordination into a shared customer workspace.</figcaption>
</figure>

## Support the relationship around the transaction

Customers and project managers worked closely together. We wanted to reduce routine administrative work while supporting the conversations that needed a person.

Alongside the submission redesign, the team delivered reusable submission templates, assay favorites, study tracking and sharing, calendars, task lists, and secure project documents. Self-service password resets and organizational user management addressed additional administrative needs.

## Connect design decisions to the platform

I led UX and front-end development, worked with business owners on scope, and coordinated with back-end teams on API design. My responsibilities also included backlog management and sprint planning.

The first implementation exposed performance and maintenance problems: assembling a page required sequential service requests, and client-side interactions depended on fragile DOM manipulation. A React and GraphQL proof of concept helped the team evaluate a different approach before replacing that implementation.

The eventual Node and React stack supported asynchronous data requests and more manageable interfaces. This was an iterative transition: new data relationships required back-end changes, and the team refined its conventions as the technology matured.

<figure>
  <img src="/img/card-work-inet-mobile.jpg" alt="iNet portal screens on a mobile device" loading="lazy" />
  <figcaption>The same submission and project workflows also needed to work on smaller screens.</figcaption>
</figure>

<details>
  <summary>Original product demonstrations</summary>
  <ul>
    <li><a href="http://assets.sial.com/deepweb/assets/inet/marketing/other/v/3/iNet-Video-1-Homepage-Screen-v3/iNet-Video-1-Homepage-Screen-v3_720p.mp4">Homepage screen</a></li>
    <li><a href="http://assets.sial.com/deepweb/assets/bioreliance/marketing/other/v/2/iNet-Video-2-iNet-Overview-v2/iNet-Video-2-iNet-Overview-v2_720p.mp4">iNet overview</a></li>
    <li><a href="http://assets.sial.com/deepweb/assets/bioreliance/marketing/other/v/3/iNet-Video-3-Assay-Information-v3/iNet-Video-3-Assay-Information-v3_720p.mp4">Assay information</a></li>
    <li><a href="http://assets.sial.com/deepweb/assets/bioreliance/marketing/other/v/2/iNet-Video-4-Submissions-and-Templates-v2/iNet-Video-4-Submissions-and-Templates-v2_720p.mp4">Submissions and templates</a></li>
    <li><a href="https://www.bioreliance.com/assets/deepweb/assets/bioreliance/marketing/other/v/2/iNet-Video-5-Study-and-Report-Tracker-v2/iNet-Video-5-Study-and-Report-Tracker-v2_720p.mp4">Study and report tracker</a></li>
    <li><a href="http://assets.sial.com/deepweb/assets/bioreliance/marketing/other/v/3/iNet-Video-6-Custom-Projects-v3/iNet-Video-6-Custom-Projects-v3_720p.mp4">Custom projects</a></li>
  </ul>
</details>
