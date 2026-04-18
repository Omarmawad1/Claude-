# Photos for the Book

Drop your dad's photos into this folder. The scaffold expects these filenames:

- `dad-park.jpg` — the sunset park photo (man on the picnic blanket)
- `dad-beach.jpg` — the beach / waterside photo (standing by the rock)
- `dad-grandkids.jpg` — the birthday photo with the grandkids

You can use any filenames you like — just update the paths inside
`../data/articles.js` to match.

## Tips

- JPG is recommended. PNG works too.
- Aim for ~1500px on the longest edge. The CSS will downscale.
- The book applies a sepia tint automatically to match the newspaper theme.
  If you'd rather keep originals in full color, edit `css/style.css` and
  remove the `filter: sepia(...)` lines on `.cover-photo`,
  `.article-photo`, and `.spread-photo`.
- For portrait-oriented photos, the full-page "spread" layout (see
  `data/articles.js`) tends to look the best.

## Adding more

Add as many photos as you want, then reference them in `data/articles.js`
either as:

- `image: "images/your-file.jpg"` inside an article object, or
- a full-page spread:

  ```js
  {
    type: "spread",
    image: "images/your-file.jpg",
    caption: "Your caption here"
  }
  ```
