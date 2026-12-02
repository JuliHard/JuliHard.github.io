# julihard.github.io

Julianna J. Harden's academic website (Cornell University, Plant Biology). Started 2026.

## What's where

| File | What it is |
|---|---|
| `index.html` | Home page: hero, About, Research, Photography preview, Publications, Teaching, Blog preview, Contact + CV |
| `photography.html` | Photography portfolio + searchable iNaturalist observation browser |
| `blog.html` | All blog posts (each post opens at `blog.html#post-id`) |
| `resources.html` | Curated resource links |
| `css/style.css` | All styling (colors are the variables at the top) |
| `js/config.js` | **Settings**: iNaturalist username, Scholar link, and your photography list |
| `js/posts.js` | **Blog posts**: add new posts at the top |
| `js/main.js` | Navigation, publications, blog rendering |
| `js/inaturalist.js` | iNaturalist + photography galleries |
| `publications.js` | Publication list (auto-generated) |
| `fetch_publications.py` | Regenerates `publications.js` from Google Scholar |
| `images/headshot.jpg` | Hero photo (compressed) |
| `images/photography/` | Put your photography here |
| `images/research/` | Put project photos here |

## Common edits

**Add a photograph:** upload the image to `images/photography/`, then add an entry to `PHOTOS` in `js/config.js`:

```js
{ src: "images/photography/my-photo.jpg", title: "Title", caption: "Optional caption", location: "Ecuador", date: "2026" },
```

**Add a research photo:** upload it to `images/research/`, then in `index.html` replace
`<div class="project-image placeholder-image">Add photo · images/research/</div>` with
`<div class="project-image"><img src="images/research/your-photo.jpg" alt="Description"></div>`.

**Add a blog post:** copy an entry in `js/posts.js`, give it a new `id`, and put it at the top of the list.

**Update publications:**

```bash
pip install requests beautifulsoup4
python fetch_publications.py
```

**Add your CV:** upload a PDF named `cv.pdf` to the top level of the repo.

**Change iNaturalist account:** edit `inatUsername` in `js/config.js`.
