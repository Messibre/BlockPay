import { useEffect } from "react";
import {
  DEFAULT_IMAGE,
  DEFAULT_KEYWORDS,
  SITE_NAME,
  SITE_URL,
} from "./config.js";

const INDEXABLE_ROBOTS =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function truncate(text, max) {
  if (!text || text.length <= max) return text;
  return `${text.slice(0, max - 1).trimEnd()}…`;
}

export default function useSeo({
  title,
  description,
  path = "/",
  robots = INDEXABLE_ROBOTS,
  image = DEFAULT_IMAGE,
  keywords = DEFAULT_KEYWORDS,
  type = "website",
}) {
  useEffect(() => {
    if (!title) return;

    const url = `${SITE_URL}${path === "/" ? "/" : path}`;
    const desc = truncate(description, 160);

    document.title = title;
    upsertCanonical(url);
    upsertMeta("name", "robots", robots);
    upsertMeta("name", "googlebot", robots);
    upsertMeta("name", "keywords", keywords);
    if (desc) upsertMeta("name", "description", desc);

    upsertMeta("property", "og:site_name", SITE_NAME);
    upsertMeta("property", "og:type", type);
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:title", title);
    if (desc) upsertMeta("property", "og:description", desc);
    upsertMeta("property", "og:image", image);

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", title);
    if (desc) upsertMeta("name", "twitter:description", desc);
    upsertMeta("name", "twitter:image", image);
  }, [title, description, path, robots, image, keywords, type]);
}
