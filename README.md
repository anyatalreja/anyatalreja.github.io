# anyatalreja.github.io

[Anya Talreja’s portfolio](https://anyatalreja.github.io/)

A static Astro portfolio with one responsive gallery and a blog. The gallery has category filters and a project viewer. The blog has tags, a random-post button and optional RSS.

## Edit in your browser

[Open the editor](https://anyatalreja.github.io/admin/) or [go directly to Pages CMS](https://app.pagescms.org/github/anyatalreja/anyatalreja.github.io).

**First visit** — The repository owner signs in with GitHub and installs the [Pages CMS GitHub App](https://pagescms.org/docs/quick-start/) for `anyatalreja/anyatalreja.github.io`. Select just this repository. Open the project on `main`. The forms come from `.pages.yml` at the root of the repo. No token or server setup is needed.

**To publish** — Save on `main`. Each save makes a GitHub commit, and [GitHub Actions](https://github.com/anyatalreja/anyatalreja.github.io/actions/workflows/pages.yml) rebuilds the site. Check the latest run before refreshing the [live site](https://anyatalreja.github.io/).

| In the editor | What to do |
| --- | --- |
| Introduction | Edit the bio and links beside the gallery. |
| Portfolio | Add a project or open a sample to replace it. Choose a cover image and fill in its description. Smaller gallery positions appear first. |
| Blog | Write a post with the visual editor. Choose a date, add tags and write a short summary. The title sets the filename when you create a post. Later title edits keep its link stable. |
| Images | Upload images or reuse them in the cover picker. Replace references to an old image before deleting it. |
| Site settings | Change the name, colors, fonts, gallery, RSS or button labels. RSS starts off. |
| Missing page | Change the message visitors see when they follow an outdated link. |

Turn off **Show sample label** when you replace an example. Turn on **Hide from the site** to save a draft. The public repository still contains saved drafts and uploaded files. Keep private material out of the repository.

The editor preserves extra keys, including custom CSS, when you save. You can still change the site address and custom CSS directly in `site.toml`. If you change the domain, update `settings.site.url` in `.pages.yml` so the editor’s page links follow it.

## Run the site

Use Node.js 22.12+ or 24 and npm. In the project folder, run the following commands.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The development server picks up edits as you save. Restart it after changing which routes exist if needed.

## Edit the site

All writing and visual settings live in Markdown and TOML. The included project images, descriptions and posts are examples. Replace them with Anya’s own work and remove `sample: true` from each file as you go.

| To change | Edit |
| --- | --- |
| Introduction and inline links | `content/profile.md` |
| Portfolio entries and order | One Markdown file per piece in `content/projects/` |
| Blog posts, dates, summaries and tags | One Markdown file per post in `content/posts/` |
| Copy for missing pages | `content/not-found.md` |
| Name, language, metadata, logo, favicon, copyright and public URL | `[site]` in `site.toml` |
| Gallery columns, crop ratio and category order | `[gallery]` in `site.toml` |
| Light and dark palettes, link colors, fonts and spacing | `[style]` in `site.toml` |
| Navigation, button text, empty states and accessibility labels | `[labels]` in `site.toml` |
| Feed availability, title and description | `[rss]` in `site.toml` |

Put images in `public/images/` and reference them with paths like `/images/orchid.webp`. The grid crops thumbnails to the configured ratio. The viewer shows the full image. To replace the flower, set `logo` to an image path. The optional `customCSS` field accepts a trusted CSS string, including multiline TOML strings.

### Add a project

Copy a file in `content/projects/` and give it a unique lowercase filename such as `leaf-study.md`. The fields between the two `---` lines are YAML frontmatter. Write the description below them using Markdown.

```markdown
---
title: "Leaf study"
category: "Artwork"
year: 2026
image: "/images/leaf-study.webp"
alt: "Pencil sketch of the branching veins in a maple leaf."
order: 15
draft: true
---

This drawing started with a single vein. I followed the smaller branches **out to the edge**.
```

Lower `order` values appear first. The default is 1000. Categories listed in `site.toml` keep their filter pages even while all their projects are hidden. They appear first, in the configured order. A new category like `Textile Studies` gets the address `/work/textile-studies/`. Update any links in `content/profile.md` when you change or remove a category.

### Write a post

Create a file such as `content/posts/folding-paper.md`. Its public address will be `/blog/folding-paper/`. Posts are sorted newest first. Use the summary for the blog listing and RSS, and the Markdown below the frontmatter for the post itself.

```markdown
---
title: "Folding paper"
date: "2026-05-14"
summary: "One fold changed the shape of my paper model."
image: "/images/fold.webp"
alt: "A folded paper model viewed from the side."
tags: ["sketchbook", "fashion"]
draft: true
---

I made three paper models and changed one fold each time.
```

For either kind of entry, remove `draft: true` or set it to `false` to publish. Drafts stay out of the pages, navigation, random-post choices and feed. Files in `public/` are always copied to the build.

### Turn RSS on or off

RSS is off by default. Edit the existing section in `site.toml`.

```toml
[rss]
enabled = false
```

Set `enabled = true` to generate `/rss.xml`, add a link on the blog and let readers discover the feed from any page. Blank feed titles and descriptions inherit the site settings. Set `[site].url` to the public origin for absolute links. Set `enabled = false` again to omit the feed and both links. Rebuild and publish after each change.

## Check and publish

- `npm run check` checks Astro and TypeScript.
- `npm test` builds the site, then checks local links, images, project viewers and RSS against the configuration.
- `npm run build` writes the production files to `dist/`.
- `npm run preview` serves the latest build locally.

Deploy the contents of `dist/` to the root of a static host. Replace the previous output when publishing so removed files, including a disabled feed, disappear.

## GitHub Pages

The production URL is [anyatalreja.github.io](https://anyatalreja.github.io/). This is a user site served from the domain root. The URL in `site.toml` controls Astro’s canonical links and any future RSS links.

Choose **GitHub Actions** under **Settings → Pages → Build and deployment → Source** in the repository. This is a one-time setting. Every push to `main` then runs [Deploy Astro to GitHub Pages](https://github.com/anyatalreja/anyatalreja.github.io/actions/workflows/pages.yml). You can also select **Run workflow** on `main` to publish the current revision.

The workflow installs locked dependencies on Node.js 24, checks the source, builds and verifies the static site, and publishes only `dist/`. Its deployment job uses GitHub’s built-in Pages permissions. No personal token or separate publishing branch is needed.
