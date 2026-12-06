---
templateKey: work-post
title: Search Result Category Templates
date: 2018-12-01T23:39:48.643Z
description: Helping scientific buyers narrow results and compare the attributes that matter.
workdate: '2018'
categories:
  - product-design
projectType: case-study
featuredHome: false
featuredIndex: false
featuredOrder: 60
archived: true
featuredimage: /img/work-banner-category-suggest.png
cardimage: /img/card-work-lookahead-filters.png
cardcolor: '#F2C750'
overview:
  problem: Buyers in a diverse scientific catalog struggled to narrow searches and compare relevant product attributes within the results.
  role: As UX and Front-End Development Manager, I led UX and coordinated scope and delivery with product management, business stakeholders, and back-end leads.
  outcome: We introduced category suggestions and configurable result templates for selected product lines. Specific post-launch metrics are not available in this account.
summary: >
  With a catalog approaching 500,000 products, a single search-result format could not serve every buyer equally well. Someone comparing antibodies needed different information from someone choosing syringe filters.
learning: |
  ## What I took forward

  Making search more useful required changes to product data as well as the interface. Giving product managers a way to configure and maintain category-specific attributes made the approach extendable to additional product lines.

  Stakeholder feedback was positive, but I no longer have the specific metrics needed to quantify the effect on filter usage or navigation between results and product pages.
continueExploring:
  - entry:
      collection: work
      id: mobile-ecommerce
    reason: "Related scientific commerce work spanning search, mobile design, performance, and platform delivery."
  - entry:
      collection: blog
      id: supporting-high-density-enterprise-uis
    reason: "Why comparison-heavy workflows need deliberate choices about information density."
  - entry:
      collection: work
      id: enterprise-design-system
    reason: "How a shared component library can accommodate specialized scientific application needs."
tags:
  - ecommerce
  - search
  - information architecture
  - sketching
---
## Understand why customers kept searching

Interviews and usability studies showed customers alternating between queries that were too broad and too narrow. Analytics also showed limited filter use.

Even after finding a useful set of results, buyers struggled to distinguish products. Descriptions combined inconsistent attributes into long strings that were difficult to scan and compare.

<figure>
  <img src="/img/search-results-A-B.png" alt="Two versions of a product search result presentation" loading="lazy" />
  <figcaption>Search results needed to support comparison across products with different attributes.</figcaption>
</figure>

## Introduce categories at the point of search

We explored category suggestions in the search typeahead to help people scope a broad query before reaching an overwhelming results page.

The pattern depended on changes to how product information was organized and indexed. Design, engineering, and product teams needed to coordinate the data and interface changes.

<figure>
  <img src="/img/card-work-lookahead-suggest.jpg" alt="Sketches of category suggestions in search typeahead" loading="lazy" />
  <figcaption>Category suggestions offered a route into a more relevant set of results.</figcaption>
</figure>

<figure>
  <img src="/img/card-work-category-diagram.jpg" alt="Flow from category suggestions to scoped search results" loading="lazy" />
</figure>

## Make the useful differences visible

Scoping the results helped, but the generic description field still made comparison difficult. We worked with product managers to identify the attributes buyers needed for each category and tested templates that gave those attributes predictable positions.

For antibodies, that meant information such as application, species, and citations. For syringe filters, diameter, pore size, and sterility mattered more.

<figure>
  <img src="/img/card-work-category-result-wireframes.jpg" alt="Wireframes for category-specific result templates" loading="lazy" />
  <figcaption>Wireframes explored a consistent layout for category-specific attributes.</figcaption>
</figure>

<figure>
  <img src="/img/card-work-category-result-template-1.jpg" alt="Search result templates with different attributes for antibodies and syringe filters" loading="lazy" />
  <figcaption>The template structure stays consistent while the attributes change with the product category.</figcaption>
</figure>

## Start with product lines that could maintain the data

We implemented configurable templates for a small number of product lines. Product managers could opt in by defining the relevant attributes and taking responsibility for populating them.

This approach let the team extend the pattern without requiring a complete catalog transformation at launch.
