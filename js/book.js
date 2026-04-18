/* ==========================================================================
   The Awad Gazette — Flipbook Engine
   Pure vanilla JS. No build step. Reads META + ARTICLES from data/articles.js.
   ========================================================================== */

(function () {
  "use strict";

  const bookEl = document.getElementById("book");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const autoBtn = document.getElementById("auto-btn");
  const tocBtn = document.getElementById("toc-btn");
  const tocDrawer = document.getElementById("toc-drawer");
  const tocList = document.getElementById("toc-list");
  const tocClose = document.getElementById("toc-close");
  const pageIndicator = document.getElementById("page-indicator");
  const todayDate = document.getElementById("today-date");

  /* ----- Today's date in classic newspaper format ----- */
  const d = new Date();
  const months = ["January","February","March","April","May","June",
                  "July","August","September","October","November","December"];
  const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  todayDate.textContent = `${days[d.getDay()]}, ${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;

  /* ==========================================================================
     Build list of spreads (each spread = two facing pages)
     ========================================================================== */

  // Page 0 (left)  = inside of front cover / blank
  // Page 0 (right) = cover visible when closed — actually the cover sits on spread 0
  // We'll construct:
  //   spread 0: [blank-left , COVER ]
  //   spread 1: [DEDICATION , TOC   ]
  //   spread 2+: articles (2 columns each, some full spreads)
  //   last spread: [last article / blank, BACK COVER]

  const pages = [];

  function addPage(html, cls) {
    pages.push({ html, cls: cls || "" });
  }

  function escape(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  /* ----- Blank inside-front ----- */
  addPage(`<div style="height:100%;"></div>`, "blank");

  /* ----- Cover ----- */
  const altList = (META.alternateTitles || [])
    .map(t => `<div>· ${escape(t)}</div>`)
    .join("");

  addPage(`
    <div class="cover">
      <div>
        <h1 class="masthead-title">${escape(META.mastheadTitle)}</h1>
        <div class="subtitle">${escape(META.subtitle)}</div>
        <div class="established">${escape(META.established)}</div>
      </div>
      <div class="cover-photo" style="background-image:url('${escape(META.coverPhoto)}');"></div>
      <div>
        <div class="name">${escape(META.subjectName)}</div>
        <div class="byline">A Keepsake Volume</div>
        ${altList ? `<div class="alt-titles">Alternate titles we considered:<br>${altList}</div>` : ""}
      </div>
    </div>
  `, "cover-page");

  /* ----- Dedication (left) ----- */
  const dedLines = (META.dedication.lines || [])
    .map(l => `<div>${escape(l)}</div>`)
    .join("");
  addPage(`
    <div class="dedication">
      <h2>${escape(META.dedication.heading)}</h2>
      <p>${dedLines}</p>
      <div class="signature">${escape(META.dedication.signature)}</div>
    </div>
  `, "dedication-page");

  /* ----- TOC (right) — will be filled after we know article page numbers ----- */
  const TOC_PAGE_INDEX = pages.length;
  addPage(`
    <div class="toc-page">
      <h2>Contents</h2>
      <div class="toc-sub">Chapters of a well-lived life</div>
      <hr class="rule-double">
      <ol class="toc-entries" id="toc-entries-inline"></ol>
    </div>
  `, "toc-inline");

  /* ----- Articles ----- */
  const tocEntries = [];

  ARTICLES.forEach((item, idx) => {
    if (item.type === "spread") {
      const pageIndex = pages.length;
      addPage(`
        <div class="spread">
          <div class="spread-photo" style="background-image:url('${escape(item.image)}');"></div>
          ${item.caption ? `<div class="spread-caption">${escape(item.caption)}</div>` : ""}
        </div>
      `, "spread-page");
      tocEntries.push({
        title: item.caption || "Photograph",
        pageIndex: pageIndex,
        isSpread: true
      });
      return;
    }

    const pageIndex = pages.length;
    const bodyHtml = (item.body || [])
      .map(p => `<p>${escape(p)}</p>`)
      .join("");

    const photoHtml = item.image
      ? `<figure class="article-photo" style="background-image:url('${escape(item.image)}');"></figure>
         ${item.caption ? `<div class="caption">${escape(item.caption)}</div>` : ""}`
      : "";

    addPage(`
      <article class="article">
        <div class="masthead-mini">${escape(META.mastheadTitle)}</div>
        <span class="kicker">Chapter ${tocEntries.filter(e => !e.isSpread).length + 1}</span>
        <h1 class="headline">${escape(item.title)}</h1>
        ${item.subtitle ? `<div class="subhead">${escape(item.subtitle)}</div>` : ""}
        <div class="meta">
          <span>By ${escape(META.subjectName)}</span>
          <span>${escape(item.date)}</span>
        </div>
        <div class="body">
          ${bodyHtml}
          ${photoHtml}
        </div>
      </article>
    `, "article-page");

    tocEntries.push({
      title: item.title,
      pageIndex: pageIndex,
      isSpread: false
    });
  });

  /* ----- Ensure even page count before back cover ----- */
  if (pages.length % 2 === 1) {
    addPage(`<div style="height:100%;"></div>`, "blank");
  }

  /* ----- Back cover ----- */
  const bcLines = (META.backCover.lines || [])
    .map(l => `<p>${escape(l)}</p>`)
    .join("");
  addPage(`
    <div class="back-cover">
      <h2>${escape(META.backCover.title)}</h2>
      ${bcLines}
      <div class="seal">${escape(META.backCover.seal)}</div>
    </div>
  `, "back-cover-page");

  /* ----- Render pages into the book -----
     Model: each "leaf" is a right-hand page that can flip to the left.
     Behind all leaves sits a static background spread (staticLeft + staticRight)
     that reflects whichever spread is currently open. Leaf N front shows
     pages[2N+1] (right of spread N) and leaf N back shows pages[2N+2] (left of
     spread N+1), so flipping leaves reveals the next spread naturally. */
  bookEl.innerHTML = "";

  // Static left page (behind everything) — we update its content as pages turn
  const staticLeft = document.createElement("div");
  staticLeft.className = "page left static-left";
  staticLeft.innerHTML = `<div class="page-face front" id="static-left-face"></div>`;
  staticLeft.style.zIndex = 1;
  bookEl.appendChild(staticLeft);

  // Static right page (behind everything) — shown when all flips done
  const staticRight = document.createElement("div");
  staticRight.className = "page right static-right";
  staticRight.innerHTML = `<div class="page-face front" id="static-right-face"></div>`;
  staticRight.style.zIndex = 1;
  bookEl.appendChild(staticRight);

  // Build flipping leaves for every RIGHT page (odd indices 1, 3, 5, ...)
  const leaves = [];
  for (let i = 1; i < pages.length; i += 2) {
    const leaf = document.createElement("div");
    leaf.className = "page right leaf";
    leaf.dataset.leafIndex = leaves.length;
    // Front = pages[i] (right side of spread), back = pages[i+1] if exists (left of next)
    const front = pages[i];
    const back = pages[i + 1] || { html: "", cls: "" };
    leaf.innerHTML = `
      <div class="page-face front">
        ${front.html}
        <div class="page-number">— ${i + 1} —</div>
      </div>
      <div class="page-face back">
        ${back.html}
        <div class="page-number">— ${i + 2} —</div>
      </div>
    `;
    bookEl.appendChild(leaf);
    leaves.push(leaf);
  }

  // Initial z-indexes: top leaf should be on top (last flipped = bottom when flipped)
  leaves.forEach((leaf, idx) => {
    leaf.style.zIndex = leaves.length - idx + 10;
  });

  const staticLeftFace = document.getElementById("static-left-face");
  const staticRightFace = document.getElementById("static-right-face");

  // Page 0 is the left-of-first-spread (we used blank). We'll update staticLeft/staticRight
  // to reflect the currently visible spread behind the top unflipped leaf.
  function renderStaticSpread(spreadIndex) {
    // Spread S shows pages[2S] (left) and pages[2S+1] (right)
    const leftPage = pages[2 * spreadIndex] || { html: "" };
    const rightPage = pages[2 * spreadIndex + 1] || { html: "" };
    staticLeftFace.innerHTML = `
      ${leftPage.html}
      <div class="page-number">— ${2 * spreadIndex + 1} —</div>
    `;
    staticRightFace.innerHTML = `
      ${rightPage.html}
      <div class="page-number">— ${2 * spreadIndex + 2} —</div>
    `;
  }

  /* ==========================================================================
     Navigation state
     ========================================================================== */

  // currentSpread: 0 = cover spread (blank | cover)
  //                1 = dedication | toc
  //                2+ = articles
  // Number of spreads = ceil(pages.length / 2)
  const totalSpreads = Math.ceil(pages.length / 2);
  let currentSpread = 0;

  function updateView() {
    // The top static spread is the "currentSpread" when on the left side
    // but when leaves have been flipped, the visible spread is actually
    // determined by how many leaves are flipped.
    //
    // Model: each leaf, when flipped, turns to reveal pages[2i+2] (left) and pages[2i+3] (right)
    // Leaves are numbered 0..leaves.length-1. Leaf k represents the turning of pages (2k+1)→(2k+2).
    //
    // After flipping leaves 0..k-1, the visible spread is k (if k < totalSpreads).
    // So currentSpread determines which leaves are flipped: leaves with index < currentSpread
    // should be flipped.

    leaves.forEach((leaf, idx) => {
      if (idx < currentSpread) {
        leaf.classList.add("flipped");
        leaf.style.zIndex = 10 + idx;
      } else {
        leaf.classList.remove("flipped");
        leaf.style.zIndex = leaves.length - idx + 10;
      }
    });

    // Update the static background spread to match currentSpread so that
    // the page behind the currently-on-top unflipped leaf shows the correct content.
    renderStaticSpread(currentSpread);

    prevBtn.disabled = currentSpread === 0;
    nextBtn.disabled = currentSpread >= totalSpreads - 1;

    const leftPage = 2 * currentSpread + 1;
    const rightPage = 2 * currentSpread + 2;
    pageIndicator.textContent = `Page ${leftPage}${rightPage <= pages.length ? "–" + Math.min(rightPage, pages.length) : ""}`;
  }

  function goTo(spread) {
    spread = Math.max(0, Math.min(totalSpreads - 1, spread));
    currentSpread = spread;
    updateView();
  }

  /* ==========================================================================
     Controls
     ========================================================================== */

  prevBtn.addEventListener("click", () => goTo(currentSpread - 1));
  nextBtn.addEventListener("click", () => goTo(currentSpread + 1));

  document.addEventListener("keydown", (e) => {
    if (tocDrawer.classList.contains("open")) return;
    if (e.key === "ArrowRight" || e.key === " ") { goTo(currentSpread + 1); e.preventDefault(); }
    if (e.key === "ArrowLeft") { goTo(currentSpread - 1); e.preventDefault(); }
    if (e.key === "Home") goTo(0);
    if (e.key === "End") goTo(totalSpreads - 1);
  });

  /* ----- Auto-play ----- */
  let autoTimer = null;
  autoBtn.addEventListener("click", () => {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
      autoBtn.textContent = "▶ Auto";
      return;
    }
    autoBtn.textContent = "❚❚ Pause";
    autoTimer = setInterval(() => {
      if (currentSpread >= totalSpreads - 1) {
        clearInterval(autoTimer);
        autoTimer = null;
        autoBtn.textContent = "▶ Auto";
        return;
      }
      goTo(currentSpread + 1);
    }, 3800);
  });

  /* ----- Click on right half to go forward, left half to go back ----- */
  bookEl.addEventListener("click", (e) => {
    const rect = bookEl.getBoundingClientRect();
    const x = e.clientX - rect.left;
    // Ignore clicks on interactive children (TOC entries)
    if (e.target.closest(".toc-entries li, button, a")) return;
    if (x > rect.width / 2) goTo(currentSpread + 1);
    else goTo(currentSpread - 1);
  });

  /* ==========================================================================
     Table of Contents
     ========================================================================== */

  // Build the TOC drawer
  function buildToc() {
    const frag = document.createDocumentFragment();
    let chapNum = 0;
    tocEntries.forEach((entry) => {
      if (!entry.isSpread) chapNum++;
      const spreadForEntry = Math.floor(entry.pageIndex / 2);
      const pageNumber = entry.pageIndex + 1;
      const label = entry.isSpread ? "✦" : String(chapNum).padStart(2, "0");

      const li = document.createElement("li");
      li.innerHTML = `
        <span class="n">${label}</span>
        <span style="flex:1;">${escape(entry.title)}</span>
        <span class="n">p.${pageNumber}</span>
      `;
      li.addEventListener("click", () => {
        goTo(spreadForEntry);
        tocDrawer.classList.remove("open");
      });
      frag.appendChild(li);
    });
    tocList.innerHTML = "";
    tocList.appendChild(frag);

    // Also fill the in-book TOC page
    const inlineToc = document.querySelectorAll(".toc-page .toc-entries");
    if (inlineToc.length) {
      let chapN = 0;
      const inner = tocEntries.map((entry) => {
        if (!entry.isSpread) chapN++;
        const pageNumber = entry.pageIndex + 1;
        const label = entry.isSpread ? "✦" : String(chapN).padStart(2, "0");
        return `
          <li data-spread="${Math.floor(entry.pageIndex / 2)}">
            <span class="chap-num">${label}</span>
            <span class="chap-title">${escape(entry.title)}</span>
            <span class="chap-dots"></span>
            <span class="chap-page">p.${pageNumber}</span>
          </li>
        `;
      }).join("");
      inlineToc.forEach(list => {
        list.innerHTML = inner;
        list.querySelectorAll("li").forEach(li => {
          li.addEventListener("click", (e) => {
            e.stopPropagation();
            goTo(parseInt(li.dataset.spread, 10));
          });
        });
      });
      // Re-render the static spread if currently on TOC
      renderStaticSpread(currentSpread);
    }
  }

  tocBtn.addEventListener("click", () => tocDrawer.classList.toggle("open"));
  tocClose.addEventListener("click", () => tocDrawer.classList.remove("open"));

  /* ==========================================================================
     Init
     ========================================================================== */

  buildToc();
  updateView();
})();
