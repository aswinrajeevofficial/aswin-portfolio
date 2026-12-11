---
title: 'Migrating my personal website to Astro'
description: 'Migrating my personal website from a propreitary low-code builder to Astro.'
pubDate: '2026-08-23'
category: 'Tech'
heroImage: '../../assets/migrating-my-personal-website.jpg'
homeFeatured: true
---

# Migrating my personal website to Astro

It's been a while since I posted my last monthly log and there's a pretty good reason for that. I took down my personal website because it was built with a no-code website builder that I had bought a lifetime license for. At the time, it was a convenient way to get something online quickly without having to think too much about hosting, layouts, or updates.

Over time, though, the platform seemed to slow down. Development has almost completely stopped, and from the outside it looks like the product may be on its way out. Before I lose access to my content entirely, I decided it was time to move to something I could own and maintain myself.

My main requirements for the new platform were:

- Flexibility - I wanted control over the structure, styling, and content of the site.
- Customisation - I did not want to be boxed into a drag-and-drop editor or a limited set of components.
- Theme support - Starting from a good-looking template would make the migration much easier.
- Performance - For a personal site and blog, pages should be lightweight and quick to load.
- Longevity - I wanted a setup based on open tools and plain files that would be easy to move again in the future if needed.

There are plenty of excellent static site generators out there, but I eventually chose Astro. It has a relatively low barrier to entry for someone who already knows JavaScript, produces very fast sites, and feels flexible without requiring me to build everything from scratch.

## Enter Astro

Astro is a modern web framework designed for fast, content-heavy websites such as blogs, portfolios, documentation sites, and small e-commerce stores.

One of its biggest selling points is its approach to JavaScript. Astro generates static HTML by default, meaning most pages can be delivered without shipping a large JavaScript bundle to the browser. Interactive components can still be added when needed, but they are treated as small, isolated pieces rather than something the entire site depends on.

That felt like a great fit for a personal website. Most of my pages are just text, images, links, and the occasional embedded widget. They do not need to behave like a full web application.

Astro also supports Markdown and MDX out of the box, which was important to me. Writing posts as files in a repository is a much more comfortable workflow than maintaining everything through a browser-based editor. It also means the content lives alongside the code and can be version controlled with Git.

## Using a theme

Although I wanted flexibility, I did not necessarily want to spend weeks designing a website from a blank page.

Astro has a large collection of starter templates and themes, so I spent some time looking through them before settling on the Astro Tone theme. It had the clean, minimal look I was after and provided a solid foundation for a personal site without being overly opinionated.

Getting it running was straightforward:

1. Clone the repository.
2. Install the dependencies.
3. Start the development server.
4. Begin replacing the sample content with my own.

Within a few minutes, I had a local version of the new site running. From there, I could make small changes to the layout, colours, typography, navigation, and page content without having to fight against a visual editor.

That alone made the project feel much more maintainable than my old setup.

## The migration

The actual migration from one platform to another was, unfortunately, much less elegant.

My old website builder did not provide a clean export path for all of my content. Some pages could be copied over fairly easily, but blog posts, images, metadata, and formatting all needed attention. It was a slow and manual process.

Each post needed to be reviewed and converted Markdown. That included:

- Recreating titles, dates, and tags
- Cleaning up old formatting
- Moving images into the new project
- Updating internal links
- Rewriting sections that no longer matched the new site structure

It was repetitive work, but it also gave me an opportunity to revisit older content that needed small edits.

## Sense of achievement

The biggest benefit of the move is that I now have much more ownership over the site.

The content is stored in plain Markdown files. The design is controlled by code and CSS. The entire project lives in Docker container. If I ever want to change hosts, redesign the site, or even move to another framework, I am not dependent on a single proprietary platform to make that possible.

There is also something satisfying about having a smaller, simpler stack. A personal website does not need a complicated backend or a large amount of client-side code. It just needs to be easy to write for, pleasant to read, and reliable.

Astro seems like a good match for that.

The site is still a work in progress, and I will probably keep tweaking the theme and adding small features over time. But getting it back online with a setup I understand and control feels like a worthwhile step forward.
