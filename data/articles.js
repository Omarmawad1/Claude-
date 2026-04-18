/* ==========================================================================
   The Awad Gazette — Book Data
   --------------------------------------------------------------------------
   HOW TO USE:
   1. Add your dad's photos to the /images folder. Suggested filenames:
        images/dad-park.jpg       (the park/sunset picnic photo)
        images/dad-beach.jpg      (the beach/water photo)
        images/dad-grandkids.jpg  (the birthday-with-grandkids photo)
        images/dad-portrait.jpg   (any other portrait for the cover)
      You can use any filenames — just reference them below.

   2. Replace the placeholder articles in ARTICLES with real Facebook posts.
      Each article supports:
        title    — the headline
        subtitle — italic subhead (optional)
        date     — e.g. "March 14, 2023"
        body     — array of paragraphs (strings). Arabic text supported.
        image    — optional path to a photo (e.g. "images/dad-park.jpg")
        caption  — caption for that photo (optional)

   3. Add a full-page photo spread by inserting an object with
      { type: "spread", image: "...", caption: "..." } anywhere in ARTICLES.

   4. Edit META below to change the book title, dad's name, or dedication.
   ========================================================================== */

const META = {
  mastheadTitle: "The Awad Gazette",
  subtitle: "Collected Writings of Mohammed Awad — A Father's Chronicle",
  subjectName: "Mohammed Awad",
  coverPhoto: "images/dad-grandkids.jpg",
  established: "Est. for Baba, with love",
  alternateTitles: [
    "From the Pen of Mohammed Awad",
    "The Mohammed Chronicle",
    "A Father's Voice",
    "Reflections — Essays by Mohammed Awad"
  ],
  dedication: {
    heading: "For Baba",
    lines: [
      "These are your words,",
      "gathered like letters from a long and generous life,",
      "pressed between the pages of this little book",
      "so that the family who loves you",
      "may hold your voice in their hands",
      "whenever they wish."
    ],
    signature: "— With love, your family"
  },
  backCover: {
    title: "Finis",
    lines: [
      "A collection of reflections, stories, and essays",
      "originally shared on Facebook by Mohammed Awad,",
      "assembled here as a keepsake for the family",
      "who have always been his best audience."
    ],
    seal: "MA"
  }
};

/* ----- Articles (placeholders — replace with real posts) ----- */
const ARTICLES = [
  {
    type: "article",
    title: "On the Morning Light",
    subtitle: "A few thoughts from the porch, before the world wakes up",
    date: "Placeholder — replace with real date",
    image: "images/dad-park.jpg",
    caption: "At the park, catching the last of the sun.",
    body: [
      "Replace this paragraph with the first paragraph of your dad's article. This first block is styled as a drop-cap opening, so the first letter will appear as an ornate initial in the margin.",
      "Add as many paragraphs as you like — they will automatically flow across two newspaper columns. Arabic text is supported; the font will fall back gracefully for right-to-left content.",
      "If you'd like to add a second photo mid-article, you can break this article into two entries and place a photo spread between them."
    ]
  },
  {
    type: "spread",
    image: "images/dad-beach.jpg",
    caption: "By the water — a quiet afternoon"
  },
  {
    type: "article",
    title: "A Letter to My Grandchildren",
    subtitle: "Small notes for the ones who will carry us forward",
    date: "Placeholder — replace with real date",
    image: "images/dad-grandkids.jpg",
    caption: "Birthday night — the whole little tribe.",
    body: [
      "Replace this text with the full text of your dad's post. The column layout will handle long passages beautifully — aim for 300–600 words per chapter for the best look on a single spread.",
      "Subsequent paragraphs appear in body style with a slight indent. Italics, bold, and quotes all render with classic newspaper typography.",
      "When you add more articles, the Table of Contents updates automatically, and the page numbers re-flow as you go."
    ]
  },
  {
    type: "article",
    title: "Placeholder Chapter Three",
    subtitle: "Replace with a real title from Facebook",
    date: "Placeholder",
    body: [
      "This is a placeholder chapter. Replace the title, date, and body with the next article you'd like to include.",
      "You can repeat this entry as many times as you need — the book will grow to fit."
    ]
  },
  {
    type: "article",
    title: "Placeholder Chapter Four",
    subtitle: "",
    date: "Placeholder",
    body: [
      "Another placeholder — copy this block and adapt for each real Facebook article you want to add.",
      "Tip: to find articles quickly, visit facebook.com/mohammed.awad.123502 while logged in, scroll through the timeline, and copy any post whose text feels like an 'article' (longer reflections, essays, letters)."
    ]
  },
  {
    type: "article",
    title: "Placeholder Chapter Five",
    subtitle: "",
    date: "Placeholder",
    image: "images/dad-park.jpg",
    caption: "A photo inside a chapter appears like this.",
    body: [
      "Articles with an image automatically weave the photo into the column flow, sepia-toned to match the newspaper style.",
      "Remove the image line if you don't want a photo in a chapter."
    ]
  },
  {
    type: "article",
    title: "Placeholder Chapter Six",
    subtitle: "",
    date: "Placeholder",
    body: [
      "Keep adding as many placeholders as you want to reserve space for future articles.",
      "When your dad writes a new one, just append another object to ARTICLES."
    ]
  }
];
