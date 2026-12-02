# julihard.github.io

Julianna J. Harden's academic website (Cornell University, Plant Biology). Started 2026.

## What's where

| File | What it is |
|---|---|
| `index.html` | Home page: hero, About, Research, Photography preview, Publications, Teaching, Blog preview, Contact + CV |
| `photography.html` | Photography portfolio + searchable iNaturalist observation browser |
| `publications.html` | Full publication list with clickable category filters |
| `blog.html` | All blog posts (each post opens at `blog.html#post-id`) |
| `resources.html` | Curated resource links |
| `css/style.css` | All styling (colors are the variables at the top) |
| `js/config.js` | **Settings**: iNaturalist username, Scholar link, and your photography list |
| `js/posts.js` | **Blog posts**: add new posts at the top |
| `js/main.js` | Navigation, publications, blog rendering |
| `js/inaturalist.js` | iNaturalist + photography galleries |
| `publications.js` | Publication list (auto-generated) |
| `fetch_publications.py` | Regenerates `publications.js` from Google Scholar |
| `images/headshot.jpg` | Headshot in the square photo panel |
| `images/field-1.jpg`, `images/field-2.jpg` | **Add these**: the two field photos in the square photo panel |
| `images/illustrations/` | Hand-drawn SVGs: cacao tree, cacao pod, endophyte micrograph, hyphae divider, pod icon |
| `images/photography/` | Put your photography here |

## Common edits

**Field photos in the hero panel:** upload two photos named `field-1.jpg` and `field-2.jpg` into `images/`.
Until they exist, labeled placeholders show in their place. Portrait or square crops work best; they're
cropped to fill automatically. (To use other file names, edit the three `<img>` tags near the top of `index.html`.)

**Add a photograph:** upload the image to `images/photography/`, then add an entry to `PHOTOS` in `js/config.js`:

```js
{ src: "images/photography/my-photo.jpg", title: "Title", caption: "Optional caption", location: "Ecuador", date: "2026" },
```

**Swap an illustration for a photo in Research:** in `index.html`, change a plate's
`<div class="plate-art">` to `<div class="plate-art has-photo">` and point its `<img>` at your photo.

**Add a blog post:** copy an entry in `js/posts.js`, give it a new `id`, and put it at the top of the list.

**Publication categories (filter tags):** edit `PUBLICATION_TAGS` in `js/config.js`. Each entry matches
part of a paper's title and lists its tags. "preprint" / "peer-reviewed" are added automatically.
To change how many papers show on the homepage, edit `data-limit="3"` in `index.html`.

**Update publications:**

```bash
pip install requests beautifulsoup4
python fetch_publications.py
```

**Add your CV:** upload a PDF named `cv.pdf` to the top level of the repo.

**Change iNaturalist account:** edit `inatUsername` in `js/config.js`.
