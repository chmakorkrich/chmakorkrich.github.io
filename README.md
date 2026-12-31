# chmakorkrich site

Portfolio and blog, built with [Astro](https://astro.build). One site; posts can mix Khmer and English freely.

```sh
pnpm install
pnpm dev        # preview at http://localhost:4321, drafts included
pnpm build      # final site in dist/, drafts left out
```

## Write a post

```sh
pnpm new "Blind XSS notes"
```

This creates a draft in `src/content/posts/`. The file name becomes the address: `blind-xss-notes.md` is served at `/posts/blind-xss-notes/`. Remove `draft: true` when it is ready.

You can open `src/content/posts/` as an Obsidian vault. Set Settings, Files and links, Default location for new attachments to the subfolder `images`. Pasted images (`![[shot.png]]`) and callouts (`> [!note]`, `> [!warning]`) both work.

| Field | Meaning |
| --- | --- |
| `title`, `date`, `category`, `description` | Required |
| `cover` | Optional, such as `./images/cover/name.png`. It is turned into halftone dots automatically. Without one, the site draws its own art from the file name |
| `coverPosition` | Optional, which part of the cover to keep when cropped, such as `right` |

## Publish

```sh
git add -A
git commit -m "Add a post"
git push
```

GitHub builds the site and updates https://chmakorkrich.github.io in a minute or two. The old Hexo site is in this repo's history, up to commit `f911943`.

## Add a glossary term

```sh
pnpm term "Path traversal"
```

This creates a draft in `src/content/glossary/`. Write one or two sentences in `short` and any longer explanation below the fields, then remove `draft: true`. The first time a post mentions the term, or one of its `aliases`, it becomes a link and shows `short` in a bubble. You don't need to change the post.

Search covers posts, the glossary and resources. It updates itself on every build.

## Add a resource

Add a Markdown file to `src/content/resources/`; copy an existing one to start. `title`, `kind`, `description` and `link` are required, `image` and `order` are optional. The text below the fields appears under "How to use it".

To host the download here, put the file in `public/files/` and set `link: /files/name.zip`.

## Change anything else

- Certifications, competition results, links and the About text: `src/site.js`
- Colours, type and layout: `src/styles/site.css`
- Manga panel shapes: `PAGES` in `src/manga/shapes.js`; halftone dots: `src/manga/halftone.js`
- Avatar: `src/assets/avatar.jpg` (the favicon and share image in `public/` are separate files)
- Moving avatar on the home page: `src/scripts/alive.js`. It uses two layers cut from the avatar, so after changing the picture, run the command at the top of `scripts/cut-avatar.py`. To go back to a still picture, remove the `<canvas>` and the last `<script>` from `src/pages/index.astro`

## Khmer motifs

- Temple flower: drawn by `node scripts/khmer.mjs`
- Angkor Wat behind the avatar and the Bayon face in the footer: made from photos by `scripts/khmer-photos.py`. Both photos are CC0 on Wikimedia Commons: [Angkor Wat, Émile Gsell, 1866, The Met](https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_Ouest_de_la_Grande_Pagode_MET_DP151650.jpg) and [Bayon](https://commons.wikimedia.org/wiki/File:Angkor_Thom_Bayon_(9725019051).jpg)

## ឆ្មាកក្រិច

- The cat is drawn in `src/meow/cat.js`, the mat in `src/meow/mat.js`. His page is `/meow/`; typing `meow` on any page opens it.
- `node scripts/cat-pictures.mjs` makes the tab icon, and profile pictures in `pictures/`, which stays on your computer.
- `scripts/khmer-name.py` turns the name into outlines from the Koulen font.
- His voice is in `src/meow/sounds/`, cut from two free recordings on Wikimedia Commons: "NoTrip.ogg" by Heismark (public domain) and "Meow of a Siamese cat - freemaster2.wav" (CC0).
- The "not found" page is `src/pages/404.astro`.

## Share pictures

Every post gets its own picture for links on Facebook, Telegram and so on: its cover in dots, its title and the cat. `src/manga/share.js` makes them on every build, at `/share/<file name>.jpg`. There is nothing to do for a new post.

## Certificate logos

They are in `src/assets/certs/`: CWEE and CPTS are cut from your own certificates, CEH comes from EC-Council's logo guide, and CRTA is CyberWarFare Labs' badge. Don't recolour, tilt or stretch them, and keep "v13" next to the CEH logo; EC-Council's rules ask for that.
