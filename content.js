(() => {
  "use strict";

  const doc = document;
  const qs = (selector, root = doc) => root.querySelector(selector);
  const qsa = (selector, root = doc) => Array.from(root.querySelectorAll(selector));

  /* Toast + clipboard (independent of app.js; only content-page controls use it) */

  const toast = qs("[data-toast]");
  let toastTimer = 0;

  const showToast = (message) => {
    if (!toast) return;
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("is-visible");
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
  };

  const copyText = async (text) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const field = doc.createElement("textarea");
        field.value = text;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.top = "-1000px";
        field.style.opacity = "0";
        doc.body.appendChild(field);
        field.select();
        const copied = doc.execCommand("copy");
        field.remove();
        if (!copied) throw new Error("copy-command-failed");
      }
      return true;
    } catch (error) {
      return false;
    }
  };

  /* Blog filters + live search -------------------------------------------- */

  const postList = qs("[data-post-list]");
  if (postList) {
    const controls = qs("[data-blog-controls]");
    const cards = qsa("[data-post-card]", postList);
    const buttons = qsa("[data-filter]", controls || doc);
    const search = qs("[data-blog-search]");
    const form = qs("[data-search-form]");
    const count = qs("[data-blog-count]");
    const empty = qs("[data-post-empty]");
    let activeCategory = "all";

    const applyFilter = () => {
      const term = (search?.value || "").trim().toLowerCase();
      let shown = 0;

      cards.forEach((card) => {
        const categoryMatch =
          activeCategory === "all" || card.dataset.category === activeCategory;
        const searchMatch = !term || (card.dataset.search || "").includes(term);
        const visible = categoryMatch && searchMatch;
        card.hidden = !visible;
        if (visible) shown += 1;
      });

      if (count) count.textContent = String(shown);
      if (empty) empty.hidden = shown !== 0;
    };

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        activeCategory = button.dataset.filter || "all";
        buttons.forEach((item) => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        applyFilter();
      });
    });

    search?.addEventListener("input", applyFilter);
    form?.addEventListener("submit", (event) => {
      event.preventDefault();
      applyFilter();
      search?.focus();
    });

    applyFilter();
  }

  /* Works filters ---------------------------------------------------------- */

  const worksControls = qs("[data-works-controls]");
  if (worksControls) {
    const items = qsa("[data-work-type]");
    const buttons = qsa("[data-work-filter]", worksControls);
    const count = qs("[data-works-count]");
    const empty = qs("[data-works-empty]");
    let activeType = "all";

    const applyWorksFilter = () => {
      let shown = 0;
      items.forEach((item) => {
        const visible =
          activeType === "all" || item.dataset.workType === activeType;
        item.hidden = !visible;
        if (visible) shown += 1;
      });
      if (count) count.textContent = String(shown);
      if (empty) empty.hidden = shown !== 0;
    };

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        activeType = button.dataset.workFilter || "all";
        buttons.forEach((item) => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        applyWorksFilter();
      });
    });

    applyWorksFilter();
  }

  /* Copy code blocks / article link --------------------------------------- */

  doc.addEventListener("click", async (event) => {
    const codeButton = event.target.closest?.("[data-copy-code]");
    if (codeButton) {
      const code = qs("pre code", codeButton.closest(".code-block") || doc);
      if (!code) return;
      const copied = await copyText(code.innerText.replace(/\n$/, ""));
      showToast(copied ? "已複製程式碼。" : "未能複製，請選取程式碼再試。");
      return;
    }

    const linkButton = event.target.closest?.("[data-copy-link]");
    if (linkButton) {
      const copied = await copyText(window.location.href.split("#")[0]);
      showToast(copied ? "已複製文章連結。" : "未能複製連結，請從網址列複製。");
    }
  });

  /* Highlight the heading currently in view in both table-of-contents copies. */

  const prose = qs("[data-prose]");
  if (prose && "IntersectionObserver" in window) {
    const headings = qsa("h2[id], h3[id]", prose);
    const links = qsa(".lesson-toc a, .lesson-toc-inline a");
    if (headings.length && links.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          if (!visible.length) return;
          const id = visible[0].target.id;
          links.forEach((link) => {
            const item = link.closest("li");
            if (item) item.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
          });
        },
        { rootMargin: "-105px 0px -68% 0px", threshold: 0 }
      );
      headings.forEach((heading) => observer.observe(heading));
    }
  }
})();
