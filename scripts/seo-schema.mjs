/**
 * Structured data for 糖糖 TONG TONG.
 *
 * Every graph only describes content that is actually visible on the page.
 * Shared @id values connect the WebSite, Organization, Person, Blog and the
 * individual pages, so a search engine can build one site-level entity graph.
 *
 * Google's documentation for each type:
 *   https://developers.google.com/search/docs/appearance/structured-data/article
 *   https://developers.google.com/search/docs/appearance/structured-data/video
 *   https://developers.google.com/search/docs/appearance/structured-data/breadcrumb
 */

import { SITE } from "./content-layout.mjs";

export const ORIGIN = SITE.origin;
export const LANG = "zh-Hant-HK";
export const DEFAULT_ROBOTS =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

const SOCIAL_PROFILES = [SITE.channel, SITE.instagram, SITE.threads, SITE.skool];

export const IDENTITY = {
  website: `${ORIGIN}/#website`,
  organization: `${ORIGIN}/#organization`,
  person: `${ORIGIN}/#person`,
  blog: `${ORIGIN}/blog/#blog`,
};

export function absolute(pathname = "") {
  return `${ORIGIN}/${String(pathname).replace(/^\/+/, "")}`;
}

export function jsonLdScript(data) {
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
}

export function graph(nodes) {
  return jsonLdScript({ "@context": "https://schema.org", "@graph": nodes });
}

/** Site-wide entities. Reused on every page; @id keeps them one entity. */
export function entityNodes() {
  return [
    {
      "@type": "WebSite",
      "@id": IDENTITY.website,
      url: `${ORIGIN}/`,
      name: "糖糖 TONG TONG",
      alternateName: "糖糖教室",
      description: SITE.description,
      inLanguage: LANG,
      publisher: { "@id": IDENTITY.organization },
    },
    {
      "@type": "Organization",
      "@id": IDENTITY.organization,
      name: "糖糖 TONG TONG",
      url: `${ORIGIN}/`,
      sameAs: SOCIAL_PROFILES,
    },
    {
      "@type": "Person",
      "@id": IDENTITY.person,
      name: "糖糖 TONG TONG",
      alternateName: "糖糖",
      url: `${ORIGIN}/`,
      description: "糖糖——住在雨聲裡的虛擬歌手，用日文唱未說出口的心事，用廣東話說日常。",
      jobTitle: "虛擬歌手・原創角色",
      knowsAbout: ["AI 音樂影像", "角色一致性", "鏡頭設計", "AI 歌聲", "網站製作"],
      image: {
        "@type": "ImageObject",
        url: `${ORIGIN}/assets/images/og-image.jpg`,
        width: 1200,
        height: 630,
      },
      sameAs: SOCIAL_PROFILES,
    },
  ];
}

export function webPageNode({ url, name, description, pageType = "WebPage", image, breadcrumb = true }) {
  const node = {
    "@type": pageType,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: LANG,
    isPartOf: { "@id": IDENTITY.website },
    about: { "@id": IDENTITY.person },
  };
  if (image) node.primaryImageOfPage = { "@type": "ImageObject", url: image };
  if (breadcrumb) node.breadcrumb = { "@id": `${url}#breadcrumb` };
  return node;
}

export function breadcrumbNode(url, crumbs) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };
}

export function blogNode(posts) {
  return {
    "@type": "Blog",
    "@id": IDENTITY.blog,
    name: "糖糖教室",
    description: "糖糖的 AI 創作、角色養成、聲音與網站製作筆記。",
    url: absolute("blog/"),
    inLanguage: LANG,
    publisher: { "@id": IDENTITY.person },
    isPartOf: { "@id": IDENTITY.website },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      "@id": `${absolute(`blog/${post.slug}/`)}#article`,
      headline: post.title,
      url: absolute(`blog/${post.slug}/`),
      datePublished: post.date,
      dateModified: post.updated || post.date,
    })),
  };
}

export function blogPostingNode(post) {
  const url = absolute(`blog/${post.slug}/`);
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.summary,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${url}#webpage` },
    datePublished: `${post.date}T00:00:00+08:00`,
    dateModified: `${post.updated || post.date}T00:00:00+08:00`,
    inLanguage: LANG,
    author: {
      "@type": "Person",
      "@id": IDENTITY.person,
      name: "糖糖 TONG TONG",
      url: `${ORIGIN}/`,
    },
    publisher: {
      "@type": "Organization",
      "@id": IDENTITY.organization,
      name: "糖糖 TONG TONG",
      url: `${ORIGIN}/`,
      sameAs: SOCIAL_PROFILES,
    },
    image: [absolute(post.cover)],
    keywords: post.tags.join(", "),
    articleSection: post.category,
    wordCount: post.wordCount,
    timeRequired: `PT${post.reading}M`,
    isAccessibleForFree: true,
    isPartOf: { "@id": IDENTITY.blog },
    breadcrumb: { "@id": `${url}#breadcrumb` },
  };
}

export function faqPageNode(url, faq) {
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: faq.map((entry) => ({
      "@type": "Question",
      name: entry.q,
      acceptedAnswer: { "@type": "Answer", text: entry.a },
    })),
  };
}

export function imageGalleryNode(series) {
  const url = absolute(`works/${series.slug}/`);
  return {
    "@type": "ImageGallery",
    "@id": `${url}#gallery`,
    name: series.title,
    description: series.description,
    url,
    inLanguage: LANG,
    isPartOf: { "@id": IDENTITY.website },
    image: series.photos.map((photo) => ({
      "@type": "ImageObject",
      contentUrl: absolute(photo.src),
      name: photo.caption,
      caption: photo.caption,
      description: photo.alt,
      width: Number(photo.width) || undefined,
      height: Number(photo.height) || undefined,
    })),
  };
}

export function worksItemListNode(items, worksUrl) {
  return {
    "@type": "ItemList",
    "@id": `${worksUrl}#works`,
    name: "糖糖 TONG TONG 原創作品",
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "CreativeWork",
        name: item.title,
        url: new URL(item.href, worksUrl).href,
        description: item.description,
        image: absolute(item.cover),
        datePublished: String(item.year),
      },
    })),
  };
}

/** The homepage graph: WebSite + Person + the films + their VideoObjects. */
export function homeGraph({ pageTitle, pageDescription, ogImage = "assets/images/og-image.jpg" }) {
  const url = `${ORIGIN}/`;
  const ogImageUrl = absolute(ogImage);
  return graph([
    ...entityNodes(),
    {
      ...webPageNode({
        url,
        name: pageTitle,
        description: pageDescription,
        image: ogImageUrl,
        breadcrumb: false,
      }),
      "@id": `${url}#webpage`,
      hasPart: [
        { "@id": `${ORIGIN}/#film-full` },
        { "@id": `${ORIGIN}/#film-vertical` },
        { "@id": `${ORIGIN}/#film-short` },
      ],
    },
    {
      "@type": "VideoObject",
      "@id": `${ORIGIN}/#film-full`,
      name: "《雨の街で》— 糖糖 TONG TONG（完整版）",
      description:
        "糖糖《雨の街で》音樂影像完整版。由 00:26 起一鏡到底，跟住糖糖行完一條雨夜街：背後跟拍、繞到正面、升到頭頂，再拉成一個 wide。日文原文與繁體中文字幕。",
      thumbnailUrl: [absolute("assets/images/film-poster-1600.webp")],
      uploadDate: "2026-12-21T00:00:00+08:00",
      duration: "PT3M59S",
      contentUrl: absolute("assets/video/rainy-street-film-720p.mp4"),
      inLanguage: "ja",
      isFamilyFriendly: true,
      mainEntityOfPage: { "@id": `${url}#webpage` },
    },
    {
      "@type": "VideoObject",
      "@id": `${ORIGIN}/#film-vertical`,
      name: "《雨の街で》9:16 完整版 — 糖糖 TONG TONG",
      description:
        "《雨の街で》3 分 58.87 秒的 9:16 直式完整版：後期重新構圖，由頭唱到尾，保留日文原文、繁體中文字幕與片尾。",
      thumbnailUrl: [absolute("assets/images/vertical-poster-720.webp")],
      uploadDate: "2026-12-21T00:00:00+08:00",
      duration: "PT3M59S",
      contentUrl: absolute("assets/video/rainy-street-vertical-720p.mp4"),
      inLanguage: "ja",
      isFamilyFriendly: true,
      mainEntityOfPage: { "@id": `${url}#webpage` },
    },
    {
      "@type": "VideoObject",
      "@id": `${ORIGIN}/#film-short`,
      name: "《雨の街で》75 秒・雨夜精華 — 糖糖 TONG TONG",
      description:
        "《雨の街で》75 秒 9:16 直式精華：由完整版 2:40–3:55 剪出，貼面特寫、頭頂環繞、雨停 wide。",
      thumbnailUrl: [absolute("assets/images/short-poster-720.webp")],
      uploadDate: "2026-12-21T00:00:00+08:00",
      duration: "PT1M15S",
      contentUrl: absolute("assets/video/rainy-street-short-720p.mp4"),
      inLanguage: "ja",
      isFamilyFriendly: true,
      mainEntityOfPage: { "@id": `${url}#webpage` },
    },
  ]);
}
