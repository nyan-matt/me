---
templateKey: blog-post
title: Lighthouse Mobile Performance Scores
featuredimage: /img/blog-banner-lighthouse.jpg
date: 2019-11-12
featuredpost: true
featuredHome: false
featuredIndex: true
archived: false
featuredOrder: null
category: performance
description: >-
  Lighthouse performance scores for popular mobile retail commerce sites

continueExploring:
  - entry:
      collection: work
      id: mobile-ecommerce
    reason: "A mobile commerce release where performance was a core requirement for design and delivery."
  - entry:
      collection: blog
      id: performance-is-part-of-ux
    reason: "A broader argument for treating performance as part of the user experience."
tags:
  - performance
  - ecommerce
  - mobile
  - UX
  - lighthouse
featuredimageCredit: Photo by Robert Wiedemann on Unsplash
updatedDate: 2026-12-01
---


<aside class="blog-note" aria-label="Article update">
  <p><strong>Historical measurements:</strong> This post was originally published in November 2019; the comparison below contains measurements recorded on February 8–9, 2020. I've retained those results and clarified their limits. Each site was tested once, and the scores should not be read as a current assessment of the sites.</p>
</aside>

## Mobile Performance

In 2016, my team was helping optimize a [mobile commerce application](/work/mobile-ecommerce/). The target was ambitious: pages should load in less than one second. Even allowing for caching and favorable network conditions, that was a difficult promise to keep.

Working on it taught me how many factors contribute to the wait a customer experiences. It also made me curious about how other commerce sites performed under the same test conditions.

## Google Lighthouse Audit Tool

I used Lighthouse's simulated mobile audit to compare the sites. It provided a repeatable test configuration and a way to inspect loading behavior, though a lab test can't capture every customer's device, connection, or visit.

Our site's performance scores had often been in the 40–50 range during the earlier work. That looked disappointing in isolation, even after several improvements. Comparing other sites gave me context, rather than a reason to treat a particular score as acceptable.

## Popular Mobile Site Scores
In February 2020, I ran another comparison. I expected the sites to perform better than the examples I had looked at during the earlier project. Several still showed long waits under the test conditions.

A few points about the results below:
- Scores were taken February 8-9, 2020
- Sites were selected semi-randomly (this seemed like a good cross section from the US)
- Are from one test audit (I did not run multiple audits)
- Capture the site home page
- Audit Settings:
  - Mobile Device
  - Simulated Slow 4G, 4x CPU Slowdown
  - Storage Cleared

For more information on how to read the scores, visit:
👉 [Lighthouse Scoring Guide](https://developers.google.com/web/tools/lighthouse/v3/scoring)
👉 [Lighthouse Score Weighting](https://docs.google.com/spreadsheets/d/1up5rxd4EMCoMaxH8cppcK1x76n6HLx0e7jxb0e0FXvc/edit#gid=0)


<div class="columns is-centered has-margin-top-32">
  <div class="column is-12 has-text-centered">
    <img class="img" srcset="/img/lighthouse-amazon.png" alt="amazon lighthouse score image" />
    <img class="img" srcset="/img/lighthouse-walmart.png" alt="walmart lighthouse score image" />
    <img class="img" srcset="/img/lighthouse-rei.png" alt="rei lighthouse score image" />
    <img class="img" srcset="/img/lighthouse-walgreens.png" alt="walgreens lighthouse score image" />
    <img class="img" srcset="/img/lighthouse-homedepot.png" alt="home depot lighthouse score image" />
  </div>
</div>

The audit version used at the time weighted First Contentful Paint, Speed Index, and Time to Interactive at 20%, 27%, and 33%. Those weights describe the historical test, not current Lighthouse scoring. Here are the recorded timings:


|            | FCP   | SI    | TTI    |  Size  |
|------------|-------|-------|--------|--------|
| amazon     | 2.7s  | 4.1s  | 9.3s   | 4.6 MB |
| walmart    | 3.9s  | 7.4s  | 17.1s  | 1.5 MB |
| rei        | 3.9s  | 9.0s  | 22.0s  | 2.6 MB |
| walgreens  | 4.3s  | 12.6s | 25.5s  | 2.3 MB |
| home depot | 3.8s  | 11.6s | 28.0s  | 6.2 MB |
<small>**FCP** = First Contentful Paint **SI** = Speed Index **TTI**= Time to Interactive</small>

## What is Going On?
The results made me wonder how performance was being measured and prioritized. The audits alone cannot tell us what decisions, constraints, or competing priorities led to those results.

According to a [2017 report from Akamai](https://www.akamai.com/us/en/about/news/press/2017-press/akamai-releases-spring-2017-state-of-online-retail-performance-report.jsp):

> - A two-second delay in web page load time increase bounce rates by 103 percent
> - A 100-millisecond delay in website load time can hurt conversion rates by 7 percent
> - 53 percent of mobile site visitors will leave a page that takes longer than three seconds to load

These are questions I'd investigate with a product team, rather than conclusions I can draw about the companies above:

- Are mobile performance results visible to the people setting priorities?
- Do the test conditions represent the devices and connections customers use?
- Is performance considered alongside layout and feature completeness?
- How are investments divided between the mobile website and native apps?

## Chinese Commerce Sites
I also tested a small selection of commerce sites from China using the same audit setup. This gives us another set of examples, not a representative comparison of the two markets.

<div class="columns is-centered has-margin-top-32">
  <div class="column is-12 has-text-centered">
    <img class="img" srcset="/img/lighthouse-pinduoduo.png" alt="pinduoduo lighthouse score image" />
    <img class="img" srcset="/img/lighthouse-qq.png" alt="qq lighthouse score image" />
    <img class="img" srcset="/img/lighthouse-tmall.png" alt="tmall lighthouse score image" />
    <img class="img" srcset="/img/lighthouse-taobao.png" alt="taobao lighthouse score image" />
    <img class="img" srcset="/img/lighthouse-jd.png" alt="jd lighthouse score image" />
  </div>
</div>

|            | FCP   | SI    | TTI    |  Size  |
|------------|-------|-------|--------|--------|
| pinduoduo  | 3.0s  | 4.2s  | 3.5s   | 2.5 MB |
| qq         | 3.5s  | 3.5s  | 4.6s   | 444 KB |
| tmall      | 3.3s  | 4.2s  | 5.5s   | 600 KB |
| taobao     | 2.6s  | 3.3s  | 7.1s   | 1.1 MB |
| jd         | 2.7s  | 6.1s  | 8.0s   | 1.2 MB |
<small>**FCP** = First Contentful Paint **SI** = Speed Index **TTI**= Time to Interactive</small>

In this sample, the Chinese sites generally used less data and became interactive sooner. Several served dedicated mobile pages, but the tests don't isolate which architectural choices caused the difference.

The recorded average Time to Interactive was 5.74 seconds for that sample and 20.38 seconds for the US sample. These were single runs on homepages. Geography, network conditions, changing content, and repeat visits could all affect the results.

What I take from this comparison is the value of looking beyond the score. Test conditions and timings make the discussion more concrete. For a product team, the next step would be repeated measurements of important customer workflows, alongside evidence from actual usage.
