(() => {
  "use strict";

  const doc = document;
  const qs = (selector, root = doc) => root.querySelector(selector);
  const qsa = (selector, root = doc) => Array.from(root.querySelectorAll(selector));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const prefersReducedMotion = () => reduceMotion.matches;

  /* Header + mobile menu -------------------------------------------------- */

  const header = qs("[data-header]");
  if (header) {
    const menuToggle = qs("[data-menu-toggle]", header);
    const menuLabel = qs("[data-menu-label]", header);
    const nav = qs("#site-nav", header);
    const main = qs("#main-content");
    const footer = qs(".site-footer");

    const syncHeader = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 14);
    };

    const setMenu = (open) => {
      header.classList.toggle("nav-open", open);
      document.body.classList.toggle("nav-open", open);
      menuToggle.setAttribute("aria-expanded", String(open));
      if (menuLabel) menuLabel.textContent = open ? "收起" : "選單";
      if (main) main.inert = open;
      if (footer) footer.inert = open;
    };

    if (menuToggle && nav) {
      menuToggle.addEventListener("click", () => {
        setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
      });

      qsa("a", nav).forEach((link) => {
        link.addEventListener("click", () => setMenu(false));
      });

      doc.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && header.classList.contains("nav-open")) {
          setMenu(false);
          menuToggle.focus();
        }
      });

      window.addEventListener("resize", () => {
        if (window.innerWidth > 960 && header.classList.contains("nav-open")) setMenu(false);
      });
    }

    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
  }

  /* Toast + clipboard ----------------------------------------------------- */

  const toast = qs("[data-toast]");
  let toastTimer = 0;

  const showToast = (message) => {
    if (!toast) return;
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("is-visible");
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
  };

  const copyText = async (text, successMessage, failureMessage) => {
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
      showToast(successMessage);
      return true;
    } catch (error) {
      showToast(failureMessage);
      return false;
    }
  };

  /* Scroll reveal --------------------------------------------------------- */

  const revealItems = qsa(".reveal");
  if (revealItems.length) {
    if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        },
        { rootMargin: "0px 0px -7% 0px", threshold: 0.08 }
      );

      revealItems.forEach((item) => {
        if (item.getBoundingClientRect().top < window.innerHeight * 0.92) {
          item.classList.add("is-visible");
        } else {
          observer.observe(item);
        }
      });
    }
  }

  /* Film player ----------------------------------------------------------- */

  const player = qs("[data-player]");
  if (player) {
    const video = qs("#film-video", player);
    const cover = qs("[data-player-cover]", player);
    const coverLabel = cover ? qs("[data-cover-label]", cover) : null;
    const coverDuration = cover ? qs("[data-cover-duration]", cover) : null;
    const modes = qsa("[data-mode]", player);
    const chapters = qsa("[data-time]", player);
    const source = video ? qs("source", video) : null;
    let currentMode = "full";
    let currentConfig = null;

    const configFor = (mode) => modes.find((button) => button.dataset.mode === mode);

    const syncCoverAria = () => {
      if (!cover) return;
      const visibleLabel = [coverLabel?.textContent, coverDuration?.textContent]
        .filter(Boolean)
        .join(" ");
      const action =
        currentMode === "full"
          ? "播放《雨の街で》音樂影像"
          : currentMode === "vertical"
            ? "播放《雨の街で》9:16 完整版"
            : currentMode === "draft"
              ? "播放《雨の街で》初稿版 MV"
              : "播放《雨の街で》75 秒精華";
      cover.setAttribute("aria-label", `${visibleLabel} — ${action}`);
    };

    const resetCover = () => {
      if (!cover || !currentConfig) return;
      cover.hidden = false;
      if (coverLabel) coverLabel.textContent = currentConfig.coverLabel;
      if (coverDuration) coverDuration.textContent = currentConfig.duration;
      syncCoverAria();
    };

    const applyMode = (mode) => {
      const button = configFor(mode);
      if (!button || !video || !source) return;

      currentMode = mode;
      currentConfig = { ...button.dataset };
      player.classList.toggle("is-short", mode === "short" || mode === "vertical");
      player.classList.toggle("is-draft", mode === "draft");

      modes.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });

      video.pause();
      video.controls = false;
      source.setAttribute("src", currentConfig.src);
      video.setAttribute("poster", currentConfig.poster);
      video.load();
      Array.from(video.textTracks).forEach((track) => {
        track.mode = "disabled";
      });
      resetCover();
    };

    if (video && source && modes.length) {
      currentConfig = { ...configFor(currentMode).dataset };
      video.controls = false;

      modes.forEach((button) => {
        button.addEventListener("click", () => {
          if (button.dataset.mode === currentMode) return;
          applyMode(button.dataset.mode);
        });
      });

      cover.addEventListener("click", () => {
        video.play().catch(() => {
          showToast("影片未能開始播放，請再試一次。");
        });
      });

      video.addEventListener("play", () => {
        video.controls = true;
        if (cover) cover.hidden = true;
      });

      video.addEventListener("ended", () => {
        video.controls = false;
        resetCover();
        if (coverLabel) coverLabel.textContent = "PLAY AGAIN";
        syncCoverAria();
      });

      video.addEventListener("error", () => {
        if (cover) cover.hidden = false;
        showToast("影片未能播放，請檢查網絡後再試。");
      });

      chapters.forEach((chapter) => {
        chapter.addEventListener("click", async () => {
          const time = Number(chapter.dataset.time) || 0;

          if (currentMode !== "full") {
            applyMode("full");
            await new Promise((resolve) => {
              if (video.readyState >= 1) return resolve();
              video.addEventListener("loadedmetadata", resolve, { once: true });
            });
          }

          try {
            video.currentTime = time;
            await video.play();
          } catch (error) {
            showToast("未能跳到這一幕，請再試一次。");
          }
        });
      });

      qsa("[data-play-film]").forEach((link) => {
        link.addEventListener("click", (event) => {
          event.preventDefault();
          if (currentMode !== "full") applyMode("full");

          video.play().catch(() => {});
          player.scrollIntoView({
            behavior: prefersReducedMotion() ? "auto" : "smooth",
            block: "start",
          });
        });
      });

      const requestedWatch = new URLSearchParams(window.location.search).get("watch");
      if (requestedWatch === "short") applyMode("short");
      if (requestedWatch === "vertical") applyMode("vertical");
      if (requestedWatch === "draft") applyMode("draft");
    }
  }

  /* Rain / memory comparison ---------------------------------------------- */

  const compare = qs("[data-compare]");
  const compareRange = qs("[data-compare-range]");
  if (compare && compareRange) {
    const syncCompare = () => {
      const value = Math.max(0, Math.min(100, Number(compareRange.value)));
      compare.style.setProperty("--split", `${value}%`);
      compareRange.setAttribute(
        "aria-valuetext",
        value === 50
          ? "一半雨後天光，一半雨夜現在"
          : `${value}% 雨後天光，${100 - value}% 雨夜現在`
      );
    };

    compareRange.addEventListener("input", syncCompare);
    syncCompare();
  }

  /* Lyric browser --------------------------------------------------------- */

  const lyricRoot = qs("[data-lyrics]");
  if (lyricRoot) {
    const slides = qsa("[data-lyric]", lyricRoot);
    const counter = qs("[data-lyric-current]", lyricRoot);
    const previous = qs("[data-lyric-prev]", lyricRoot);
    const next = qs("[data-lyric-next]", lyricRoot);
    const pick = qs("[data-lyric-pick]", lyricRoot);
    const copy = qs("[data-copy-lyric]", lyricRoot);
    const total = qs("[data-lyric-total]", lyricRoot);
    const allDetails = qs("[data-lyrics-all]", lyricRoot);
    const lyricSelects = qsa("[data-lyric-select]", lyricRoot);
    const copyAll = qs("[data-copy-all-lyrics]", lyricRoot);
    let active = 0;

    const showLyric = (index) => {
      active = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        slide.hidden = slideIndex !== active;
      });
      if (counter) counter.textContent = String(active + 1).padStart(2, "0");
      if (total) total.textContent = String(slides.length).padStart(2, "0");
      lyricSelects.forEach((button, buttonIndex) => {
        button.setAttribute("aria-pressed", String(buttonIndex === active));
      });
    };

    if (slides.length) showLyric(0);

    if (previous) previous.addEventListener("click", () => showLyric(active - 1));
    if (next) next.addEventListener("click", () => showLyric(active + 1));

    if (pick) {
      pick.addEventListener("click", () => {
        if (slides.length < 2) return;
        let index = active;
        while (index === active) index = Math.floor(Math.random() * slides.length);
        showLyric(index);
      });
    }

    lyricSelects.forEach((button, index) => {
      button.addEventListener("click", () => {
        showLyric(index);
        if (allDetails) allDetails.open = false;
        if (previous) previous.focus({ preventScroll: true });
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        lyricRoot.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "center",
        });
        showToast(`已揀第 ${index + 1} 句歌詞。`);
      });
    });

    if (copy) {
      copy.addEventListener("click", () => {
        const slide = slides[active];
        if (!slide) return;
        const jp = slide.querySelector(".lyric__jp")?.innerText.trim() || "";
        const zh = slide.querySelector(".lyric__zh")?.innerText.trim() || "";
        copyText(
          `${jp}\n${zh}\n— 糖糖《雨の街で》`,
          "已複製這句歌詞。",
          "未能複製，請長按歌詞選取。"
        );
      });
    }

    if (copyAll) {
      copyAll.addEventListener("click", () => {
        const allLyrics = slides
          .map((slide) => {
            const jp = slide.querySelector(".lyric__jp")?.textContent.trim() || "";
            const zh = slide.querySelector(".lyric__zh")?.textContent.trim() || "";
            return `${jp}\n${zh}`;
          })
          .join("\n\n");
        copyText(
          `《雨の街で》— 糖糖\n完成版 MV 字幕\n\n${allLyrics}`,
          `已複製全部 ${slides.length} 句歌詞。`,
          "未能複製，請長按歌詞選取。"
        );
      });
    }
  }

  /* Animated bar charts --------------------------------------------------- */

  const charts = qsa("[data-chart]");
  if (charts.length) {
    charts.forEach((chart) => {
      const rows = qsa(".data-chart__row", chart);
      const values = rows.map((row) => Number(row.dataset.value) || 0);
      const max = Math.max(1, ...values);
      rows.forEach((row) => {
        const value = Number(row.dataset.value) || 0;
        row.style.setProperty("--bar", `${((Math.max(0, value) / max) * 100).toFixed(2)}%`);
      });
    });

    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      charts.forEach((chart) => chart.classList.add("is-visible"));
    } else {
      const chartObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            chartObserver.unobserve(entry.target);
          });
        },
        { threshold: 0.25 }
      );
      charts.forEach((chart) => chartObserver.observe(chart));
    }
  }

  /* Share ----------------------------------------------------------------- */

  qsa("[data-share]").forEach((button) => {
    button.addEventListener("click", async () => {
      const cleanUrl = window.location.href.split("#")[0].split("?")[0];
      const shareData = {
        title: "糖糖 TONG TONG｜有些話，只在雨裡說。",
        text: "聽糖糖《雨の街で》——一場雨，兩種天氣。",
        url: cleanUrl,
      };

      if (typeof navigator.share === "function") {
        try {
          await navigator.share(shareData);
          showToast("多謝你，把今晚的雨分享出去。");
          return;
        } catch (error) {
          if (error && error.name === "AbortError") return;
        }
      }

      await copyText(
        shareData.url,
        "已複製網站連結，傳給今晚想到的人吧。",
        "未能複製連結，請從網址列複製。"
      );
    });
  });
})();
