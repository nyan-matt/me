---
templateKey: blog-post
title: Site Redesign - Moving to JAMstack using Gatsby, Netlify, and Netlify CMS
featuredimage: /img/blog-banner-jamstack.jpg
date: 2020-04-26
featuredHome: false
featuredIndex: true
archived: false
featuredOrder: null
category: ux-engineering
featuredpost: true
description: >-
  What I learned when moving my personal portfolio & blog to a static site generator

continueExploring:
  - entry:
      collection: work
      id: next-bookshelf
    reason: "Another exploration of React frameworks, data services, and deploying a small application."
  - entry:
      collection: blog
      id: performance-is-part-of-ux
    reason: "Why performance matters alongside the tooling and architecture behind a website."
tags:
  - process
  - react
  - netlify
  - gatsby
  - PWA
  - JAMstack
  - Netlify CMS
featuredimageCredit: Photo by Alexander Sinn on Unsplash
updatedDate: 2026-12-01
---


<aside class="blog-note" aria-label="Article update">
  <p><strong>Historical setup:</strong> This article describes the Gatsby and Netlify CMS version of my portfolio built in 2020. The current site uses Astro. I've kept the original implementation notes and examples for context; they aren't setup instructions for the current repository.</p>
</aside>

## Way Back in the Day

My portfolio has been through a few iterations, from a homemade PHP and MySQL site to a single static page updated by FTP. In 2019, innovation time at 1904labs gave me a chance to try something different.

I started with a [small Gatsby and Netlify experiment](/work/seven-habits-pwa/). I liked the workflow enough that my next project became a refresh of this site.

## Why JAMstack?

The attraction was a combination of performance and a development workflow I enjoyed. Gatsby generated the pages, Netlify handled builds and hosting, and Netlify CMS gave me a way to edit content through a browser.

For this site, that meant serving prebuilt pages while keeping content and code together in Git. Once the repository was connected to Netlify, publishing was a matter of pushing a change. That part felt pretty magical.

<figure>
  <img src="/img/blog-lighthouse-matthewrea.png" alt="Lighthouse audit results for the Gatsby version of this portfolio." loading="lazy" />
  <figcaption>A Lighthouse audit of the Gatsby site described in this 2020 article.</figcaption>
</figure>

## A New Mental Model

The main shift was moving page generation from request time to build time. Instead of fetching content from a database and filling a template for each request, Gatsby did that work ahead of time. The resulting pages could be served through a CDN.

Dynamic features could still use APIs or serverless functions. The useful distinction for my site was that reading a blog post didn't require the content-management system to be running behind it.

## Content as Code

In this setup, Markdown files lived alongside the site code. That let content changes use the same commits, pull requests, and preview builds as changes to the application.

That isn't a requirement of every static site. A separate CMS can also supply content at build time. For my portfolio, keeping the content in Git made the whole process easier to follow.

So, did authors need to learn Git? Netlify CMS provided a form-based editor that turned content updates into commits. Structured fields such as titles, images, and dates could be edited through familiar controls, while Markdown handled the article body.

<figure>
  <img src="/img/blog-post-editor.jpg" alt="The original Netlify CMS content editor with an article preview." loading="lazy" />
  <figcaption>The CMS exposed repository-backed content through a browser-based editor.</figcaption>
</figure>

## Getting Started

The rest of this article records the setup I used and the parts I had to work through. Some familiarity with React and Git helps. The original stack consisted of:

- [Gatsby](https://www.gatsbyjs.org/): the static site generator.
- [Netlify CMS](https://www.netlifycms.org/): the content editor backed by the Git repository.
- [Netlify](https://www.netlify.com/): the build and hosting platform.

I started from [gatsby-starter-netlify-cms](https://github.com/netlify-templates/gatsby-starter-netlify-cms), connected the repository to Netlify, and configured the CMS authentication. Cloning the repository locally gave me a development environment for working on the templates and components.

The useful part was seeing both kinds of edits follow the same path. A code change pushed from my local checkout triggered a build. A blog post published through the CMS also created a commit and triggered a build. Once that connection was working, I could focus on the site itself.

## Gatsby
Gatsby is our static site generator, and where we'll be spending the majority of our time. Based in React, Gatsby allows us to develop an application with reusable components, and much like Create React App, it abstracts away the webpack configuration so it's really easy to develop a modern application without much configuration and setup. Unlike Create React App, Gatsby supports the static rendering of pages which is done when the site built, rather than at runtime when the page is requested. Another nice feature is that your site can be rendered without client side JavaScript enabled, but when it is present, Gatsby plays like a client side app; taking advantage of dynamic routing and content prefetching for a super fast and extremely responsive page load times.

For more information about the differences among static rendering, server rendering, and client side rendering, I found [Rendering on the Web](https://developers.google.com/web/updates/2019/02/rendering-on-the-web) to be a great resource.

### Directory Structure
If we look inside the src folder it looks like a typical react setup with a few additions:

- `/src/components` - is a flat list of react components used to compose our UI

- `/src/pages` - contains content in the form of Markdown files; subdirectories reflect our routes that will be generated when we build our site

- `/src/templates` - contain templates that function as sort of a "glue" that connects our UI components and content using a query language called GraphQL.

Outside our src folder we have two files sitting at the root of our project that contain configurations for Gatsby plugin functionality and instructions on how to build our static pages:

- `gatsby-node.js` - configure how pages will be built

- `gatsby-config.js` - configure plugins from the Gatsby ecosystem

 A word about Gatsby plugins - These are small, self-contained utilities or functionality implementing Gatsby APIs, usually exposed and configured through options in the gatsby-config file. There are hundreds of plugins available through the [Gatsby Plugin Library](https://www.gatsbyjs.org/plugins/)


Reading the [documentation](https://www.gatsbyjs.org/docs/) is a good way to understand how Gatsby works. If you are more apt to learn-by-doing, our starter repo is fairly easy to reason about. Try editing existing page content and layouts as an initial way-finding exercise, then adding content to existing pages, or a new type of page as you become more familiar with the repo, returning to the documentation when needed.

### Data Fetching & GraphQL
Gatsby leans heavily on GraphQL to source data for pages and components. If you're not familiar, GraphQL is just a way to query for data, but it also allows us control what data we request and the shape that it is returned. As the name implies, it has some similarities with graph database structures in describing relationships among data which is very convenient when constructing our query. In Gatsby, we use GraphQL to describe the type of data we need to populate our page or component. Because we are generating a static site, you might ask why GraphQL is necessary, or even a good idea. I think the power in GraphQL lies in the flexibility it provides; even though the site is built statically, having content available as data that can be sliced and diced in countless ways provides opportunities for building your static site as if it were dynamic.

One way to illustrate this flexibility is to run the local Graphiql client, located at `/___graphql`, and take a look at the explorer panel. Our starter project has some very basic queries - for a given page, the query might just describe the title, description, date, and the body of the page (html). To get all the blog posts, we might use an `allMarkdownRemark()` query filtered by templateKey and ordered by date to return the titles of all of our blog posts with an excerpt to preview. These queries are usually located in the template file, but can also be co-located inside a component as a StaticQuery (e.g., Blogroll.js). You might notice all of the options in the explorer panel of the graphiql client - some of these are baked into Gatsby (e.g., Word Count or Time to Read), but depending on your needs, you may structure your frontmatter fields in your markdown files to enable all sorts of rich data and customized views within your application.

<div class="columns is-centered has-margin-top-32">
  <div class="column is-12 has-text-centered">
    <img class="img" srcset="/img/blog-graphiql.jpg" alt="GraphiQL editor" />
    <figcaption>Screenshot of GraphiQL editor</figcaption>
  </div>
</div>

### Styling
Our starter uses [Bulma](https://bulma.io/), an open source CSS framework based on Flexbox. Similar to Bootstrap, Bulma offers easy to understand class names and has good documentation. Unlike Bootstrap, it does not require or come with JavaScript. Prior to my site redesign, I had limited exposure to Bulma, but I'm happy to say that the learning curve was quite small, and most of the problems I encountered were because I did not read the documentation correctly. In this project, there is an `all.sass` file located under the components folder - although not exactly where I would expect it to be, it's easy enough to pull it into a styles folder and tease out the variables into their own import, add utilities, or organize based on your needs. One important thing to keep remember is to import bulma after you have declared any overrides (e.g., specifying your own values for bulma variables)

Importing all of bulma styles can inflate your css file size, but thanks to the Gatsby plugin `gatsby-plugin-purgecss`, during build time, any unused styles are removed. For me, this represents about a 80% reduction in my css file size, going from 213KB to 41kb!  Keep in mind, the purge of styles is based only what gets processes by Webpack. That means, for example, if you are embedding html with custom style classes in your markdown files (sometimes this is useful when you need more layout control in your body content) you might load up a content page and see that the style you defined doesn't appear to be applied. This is likely because during build, webpack couldn't find any instances of the class, and purged the style. Fortunately, the plugin accepts a whitelist option applied in `gatsby-config.js` that will allow you to add a list of selectors to skip during the purge step.

### SEO, Helmet, and Google Analytics
Search engine optimization can be tricky and tedious, but it really can't be ignored if you want your site to be found and indexed. Because we are generating performant pages, we already have an advantage as Google looks at page speed as a signal to their search algorithm, and if we are creating high quality content, then most of the hard work is done. Luckily, Gatsby supports methods for generating semantic pages and provides access to the meta fields in our document head that are crucial for search engines. Out-of-the-box, we can use Helmet to provide that data and hoist it up to the document head where it belongs. You may notice in the `Layout.js` component, we have some boilerplate meta tags exposed as Helmet children. The default values for these are fetched using the `useSiteMetadata()` query, pulling title and description from your gatsby config. This will at least provide default values, but you will want to work on this if you want to level-up your SEO game.

While our Layout file contains defaults, we can pass in more meaningful values within our template pages. You can see this concept working in the `blog-post.js` template, where we query the data from the blog post markdown, and pass in our frontmatter values into our template component as Helmet children. With a little work, you can include page specific data to your meta tags like [description](https://moz.com/learn/seo/meta-description) and [open graphs](https://ogp.me/). Adding structured data in the form of [json-ld](https://moz.com/blog/writing-structured-data-guide) is also an underrated, low-effort way to provide search engines with more information about your content.

When it comes time to launch, you probably want to have some visibility into how your site is performing. Adding Google Analytics can provide you with a window into your site's visitors and behavior. Usually implementing GA involves adding snippets of code to your pages. While this is not a huge effort, it does come with a few downsides. Since we are using Netlify, I wanted to point out a nifty feature that allows you to inject scripts into your deployed code without keeping that code in your repository. Using [snippet injection](https://docs.netlify.com/site-deploys/post-processing/snippet-injection/), we can include any required GA tags from the Netlify build & deploy screen.

Because our deployed Gatsby site supports client-side routing, sometimes how those route changes are reported to GA can be inconsistent. To mitigate this, you may want to read more this [in-depth article](https://www.analyticsmania.com/post/single-page-web-app-with-google-tag-manager/) on how it's possible to use GTM (Google Tag Manager) in conjunction with GA to make sure your analytics are being reported correctly.

### Making a PWA
Creating a Progressive Web App (PWA) from an existing Gatsby project is easy using `gatsby-plugin-manifest` and `gatsby-plugin-offline`.  The [Gatsby PWA docs](https://www.gatsbyjs.org/docs/progressive-web-app/) provide a good overview of what is needed. My advice would be to complete this step near the end of your project - sometimes a misconfigured service worker can be hard to debug. For more information on service workers, see [Service Workers: an Introduction](https://developers.google.com/web/fundamentals/primers/service-workers/).

### Lighthouse Audit
Performing a lighthouse audit will provide feedback around your site's performance and include suggestions on how to improve your scores for SEO, Best Practices, and Accessibility.  By default, our starter comes with an impressive score, so make sure that as you develop your application, you are keeping the audit scores in mind. If your site is image-heavy, make sure you are utilizing all the benefits that come with plugins like `gatsby-image-sharp` to ensure that your images are optimized correctly. Other "gotchas" may include making sure your 3rd party scripts (GTM, GA) are configured with the correct crossorigin attribute if lighthouse complains about preconnecting or dns-prefetch.

<hr />

## Netlify CMS
As I mentioned earlier, most of the development work will fall into the Gatsby bucket, but there is some configuration work needed in order enable Netlify CMS to read, edit, and create content from a web-based interface. Without some adapter (such as Netlify CMS) our content updates would be driven through a git workflow. For a solo developer or portfolio site, this is fine, however, if your site requires less tech-savvy users to update content, you'll want to have some way to facilitate this without teaching git commands or raw markdown editing.

Enter [Netlify CMS](https://www.netlifycms.org/), an open source content management system that can sit on top of our site and make content edits and issue git commands through a familiar form-based UI. Although built by Netlify, it is not the same thing as Netlify *the platform* (which handles build & deploy duties), Netlify CMS is a separate, open source project that wraps git workflow to make it more accessible to non-developer roles. Luckily, our starter has Netlify CMS baked in, and there are only a few items we will need to cover.

### The Basics
We covered how our markdown content contains data - some structured, as in the case of our frontmatter fields. Below the last "---"  delimiter, we have the content body which usually consists of unstructured markdown and/or html. How you structure the frontmatter data is completely up to you - personally I find that adding more fields provides flexibility when you query your data and more control as to how it is presented. Because these fields are really just key value pairs, we can define what type of data structure makes sense for each field value (image, list, string, etc.)  In doing so, we can describe the type of UI control or widget would best fit the task of editing or creating this data.

Essentially, when we have that definition, we can tell Netlify CMS how the content editor for that page should function. We define these field types through a yaml configuration file.

### YAML me
The configuration file can be found at `/static/admin/config.yml`. Among instructions for how to authenticate, what commit messages should look like, and where media should be uploaded, there is a configuration called "collections" which helps define how the CMS should render frontmatter fields for editing. For example, if we look at a blog post, it's yaml configuration, and the Netlify CMS editor, you can see how these work.

📄 **content markdown**
```markdown
---
templateKey: blog-post
title: Making sense of the SCAA’s new Flavor Wheel
date: 2016-12-17T15:04:10.000Z
featuredpost: false
featuredimage: /img/flavor_wheel.jpg
description: The Coffee Taster’s Flavor Wheel, the official resource used by coffee tasters, has been revised for the first time this year.
tags:
  - flavor
  - tasting
---
```

📄 **blog collection yaml**
```yaml
collections:
  - name: "blog"
    label: "Blog"
    folder: "src/pages/blog"
    create: true
    slug: "{{year}}-{{month}}-{{day}}-{{slug}}"
    fields:
      - {label: "Template Key", name: "templateKey", widget: "hidden", default: "blog-post"}
      - {label: "Title", name: "title", widget: "string"}
      - {label: "Publish Date", name: "date", widget: "datetime"}
      - {label: "Description", name: "description", widget: "text"}
      - {label: "Featured Post", name: "featuredpost", widget: "boolean"}
      - {label: "Featured Image", name: "featuredimage", widget: image}
      - {label: "Body", name: "body", widget: "markdown"}
      - {label: "Tags", name: "tags", widget: "list"}

```
📷 **Netlify CMS Editor UI**
<div class="columns is-centered has-margin-top-16">
  <div class="column is-12 has-text-centered">
    <img class="img" srcset="/img/blog-yml-editor.jpg" alt="Content editor" />
    <figcaption>Screenshot of CMS content editor UI</figcaption>
  </div>
</div>

When the configuration of a field (aka *widget*) is a string, in the CMS UI it will be rendered with a textfield. Booleans get a toggle switch, and datetimes get a calendar picker. Netlify CMS has around [16 default widgets](https://www.netlifycms.org/docs/widgets/), but you can also [create your own](https://www.netlifycms.org/docs/custom-widgets/). There is a [nice kitchen sink demo](https://cms-demo.netlify.com/#/collections/kitchenSink/entries/a-big-entry-with-all-the-things) which uses all the widget types on a fictional page.

The frontmatter & widget fields don't necessarily need to have a renderable UI on your site - you can also use these fields as flags to provide input to props if you need to enable some sort of conditional rendering at build time. Just remember that if you have added any frontmatter fields to your pages, they will need to be configured in the config.yml file if you want them to be editable through the CMS UI.

If you have optional fields, you mark these as `required: false`, but keep in mind if the field is an object, you'll need to mark each of the child fields not required.

### What are Pages and Collections?
In the config file, content is captured in the collections list. Content that has a repeatable data structure such as blog posts or products are referred to as folder collections. This simply means that there may be multiple instances of this type of content contained in a folder, and provides in the specified folder to get a list of content. The CMS may be instructed to create new types of this content by flagging `create: true` in the config. If true, the CMS UI will provide a "Create" button that provides a blank form for creating a new instance, and that content will be saved in the specified folder.

Content that does not have a repeatable data structure are file collections, and as you could probably guess, these will be single pages such as *home* and *about*. For these collection types, the config requires the file name and path. Since these are unique pages, there is no option to create these in the CMS.

### CMS Preview Templates
The `/src/cms` folder contains preview templates that the CMS uses to render a page preview for the content editor. These templates are imported and registered in the `cms.js` file, and live in the `preview-templates` folder. The preview templates just wrap the actual templates (defined in `/src/templates`) and pass in the data from the CMS widgets. As with the config file, any additional fields beyond what is in the starter template should be represented here.

### CMS UI Always Publishes to Remote
When testing the CMS locally, (i.e., http://localhost:8000/admin) you may expect that any updates performed through the CMS would update your local branch content(at least I did), however, keep in mind that these updates will actually be pushed to your master branch (depending on configuration). If you do happen to publish to master, just remember to fetch those changes locally so you won't have to deal with a merge conflict later. Not a big deal, but it's worth mentioning.

<hr />

For me, the lasting benefit was bringing content and code into the same review and deployment workflow. The tools have changed since this rebuild, but that approach is still useful. If you have questions about the original setup, please [reach out](/contact/).
