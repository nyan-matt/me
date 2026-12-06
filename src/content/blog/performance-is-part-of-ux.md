---
templateKey: blog-post
title: Performance is a (Big) Part of UX
featuredimage: /img/blog-banner-performance.jpg
date: 2018-02-01
featuredpost: true
featuredHome: false
featuredIndex: true
archived: false
featuredOrder: null
category: performance
description: Practical ways designers can make performance part of product decisions and everyday testing.
continueExploring:
  - entry:
      collection: work
      id: mobile-ecommerce
    reason: "How performance requirements shaped a mobile commerce application and its underlying services."
  - entry:
      collection: blog
      id: lighthouse-mobile-performance-scores
    reason: "A historical look at mobile commerce audit results and what those scores can tell us."
tags:
  - performance
  - mobile
  - UX
featuredimageCredit: Photo by Veri Ivanova on Unsplash
updatedDate: 2026-12-01
---

## Performance

A slow product changes how people experience it, regardless of how carefully we've designed the interface. Yet performance often has no clear owner until something goes wrong. By then, the team may be trying to fix a problem built into several layers of the product.

Teams don't usually set out to build something slow. More often, several pressures add up:

- Performance isn't an explicit priority or part of the team's success measures.
- Designers treat it as an implementation detail.
- Feature delivery takes precedence over optimization and maintenance.
- A slow dependency holds up an otherwise responsive workflow.
- Teams confuse avoiding premature optimization with postponing performance decisions altogether.

Measuring individual services helps, but users experience the whole interaction. Network conditions, devices, and the connections between systems all contribute to the wait.

## Squeaky wheels

Designers may not control the architecture or backend, but we can make performance part of the conversation before it becomes a late addition to the requirements.

- **Agree on a performance budget.** Talk with the team about what people should experience and what you'll measure. Tim Kadlec's [introduction to performance budgets](https://timkadlec.com/2013/01/setting-a-performance-budget/) is a useful starting point.
- **Discuss the cost of design choices.** Images, third-party content, and data-heavy interactions all deserve a conversation about how they'll load and behave.
- **Get off your desktop.** Try the experience on different devices and slower connections. Simulated tests can help identify issues, alongside testing on actual devices.
- **Test the complete workflow.** A fast initial page doesn't tell you how long someone waits for the next action or dependent service.

Designing for slower connections also respects people's data usage, battery life, and circumstances. A fast connection at the office can hide problems that are obvious elsewhere.

If performance keeps losing out to other priorities, bring a concrete example to the discussion. Showing the wait during a routine task can make the cost easier to understand than another score on a dashboard.

## Reading

- [Why performance matters](https://web.dev/articles/why-speed-matters)
- [Setting a performance budget](https://timkadlec.com/2013/01/setting-a-performance-budget/)
