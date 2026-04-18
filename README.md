# The Awad Gazette

An animated, vintage-newspaper-style flipbook built as a gift for Baba —
a keepsake of his collected Facebook writings.

![vintage-newspaper](https://img.shields.io/badge/theme-vintage_newspaper-8b2a1f)
![no-build](https://img.shields.io/badge/build-none_(open_index.html)-9b7b3a)

---

## Quick start

1. **Open it.** Double-click `index.html`, or run a tiny local server:
   ```bash
   python3 -m http.server 8000
   # then visit http://localhost:8000
   ```
2. **Add photos.** Drop photos of your dad into `/images/`:
   - `dad-park.jpg` (sunset park picnic)
   - `dad-beach.jpg` (by the water)
   - `dad-grandkids.jpg` (birthday with grandkids)
3. **Add articles.** Open `/data/articles.js` and replace the
   placeholder chapters with real Facebook posts. Every entry is just:
   ```js
   {
     type: "article",
     title: "Headline here",
     subtitle: "Optional subhead",
     date: "March 14, 2023",
     image: "images/dad-park.jpg",   // optional
     caption: "A photo caption",     // optional
     body: [
       "First paragraph of the article.",
       "Second paragraph.",
       "As many as you like."
     ]
   }
   ```
4. **Refresh.** The Table of Contents, page numbers, and cover will
   update automatically.

No build step, no dependencies — pure HTML/CSS/JS.

---

## Getting the articles off Facebook

Facebook blocks automated scraping of personal profiles, so this has
to be a manual (but quick) copy-paste. The easiest path:

**Option A — Download your own data (cleanest, if it's your dad's
account and he's willing to log in):**

1. Sign in at facebook.com as Baba.
2. Go to `Settings & privacy → Settings → Your Facebook information
   → Download your information` (or
   `accountscenter.facebook.com/info_and_permissions/dyi`).
3. Choose **Posts** only, format **HTML** (easier to read) or
   **JSON** (easier to parse).
4. Download the archive. Your posts will be in `posts/your_posts_*.html`
   or `.json`. Copy the text of each long-form post into
   `data/articles.js`.

**Option B — Copy a few at a time:**

1. Visit `facebook.com/mohammed.awad.123502` while logged in.
2. Scroll through the timeline.
3. For each post that reads like an article (long reflection, story,
   letter), copy the text into a new entry in `data/articles.js`.

If you paste Arabic text, it will render in the newspaper serif font and
flow across two columns correctly.

---

## Features

- **3D page-flip animation** on every page turn (respects
  `prefers-reduced-motion`).
- **Auto-generated Table of Contents** — both as a side drawer and
  as a page inside the book.
- **Navigation:** click the right half of the book to go forward,
  left half to go back. Arrow keys and Home/End also work.
- **Auto-play** button for a slideshow reading.
- **Photo spreads** for full-bleed portrait photos between chapters.
- **Sepia-toned photos** automatically styled to match the newspaper
  feel (toggle off in `css/style.css` if undesired).
- **Responsive** — on narrow screens, the book collapses to single-page
  reading.

---

## Customizing

Almost everything you'd want to change lives in one of three files:

| Want to change...              | Edit                        |
|--------------------------------|-----------------------------|
| Book title, dad's name, cover photo, dedication | `data/articles.js` (the `META` object) |
| Article content, photos inside chapters | `data/articles.js` (the `ARTICLES` array) |
| Colors, fonts, paper texture    | `css/style.css` (the `:root` variables at the top) |
| Navigation / flip behavior      | `js/book.js`                |

---

## File structure

```
.
├── index.html          # entry point
├── css/
│   └── style.css       # vintage newspaper styling + flip animation
├── js/
│   └── book.js         # page navigation + flip engine
├── data/
│   └── articles.js     # YOU EDIT: META + ARTICLES
├── images/
│   ├── README.md       # naming conventions
│   ├── placeholder.svg # shown until real photos are added
│   ├── dad-park.jpg         (you add)
│   ├── dad-beach.jpg        (you add)
│   └── dad-grandkids.jpg    (you add)
└── README.md           # this file
```

---

## Alternate book titles (already on the cover)

The cover includes these as "alternates we considered" — feel free to
promote any of them to the main masthead by editing `META.mastheadTitle`
in `data/articles.js`:

- **The Awad Gazette** *(current)*
- From the Pen of Mohammed Awad
- The Mohammed Chronicle
- A Father's Voice
- Reflections — Essays by Mohammed Awad

---

Made with love for Baba.
