import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getSeo, SITE, DEFAULT_IMAGE, articleSchema } from "../data/seo";

function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

// Keeps the page title, description, canonical URL, social tags and
// article structured data in step with the current page, then records
// the page view in Google Analytics with the correct title.
export default function useSEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    const seo = getSeo(path);
    const url = `${SITE}${path === "/" ? "/" : path}`;
    const title = seo?.title || "Page not found | Indenio";

    document.title = title;
    setMeta("name", "robots", seo ? "index, follow" : "noindex");
    if (seo) {
      setMeta("name", "description", seo.description);
      setMeta("property", "og:title", seo.title);
      setMeta("property", "og:description", seo.description);
      setMeta("property", "og:url", url);
      setMeta("property", "og:type", seo.type || "website");
      setMeta("property", "og:image", seo.image || DEFAULT_IMAGE);
      setMeta("name", "twitter:title", seo.title);
      setMeta("name", "twitter:description", seo.description);
      setMeta("name", "twitter:image", seo.image || DEFAULT_IMAGE);
      setCanonical(url);
    }

    const old = document.getElementById("ld-page");
    if (old) old.remove();
    if (seo?.post) {
      const s = document.createElement("script");
      s.type = "application/ld+json";
      s.id = "ld-page";
      s.textContent = JSON.stringify(articleSchema(seo.post));
      document.head.appendChild(s);
    }

    if (typeof window.gtag === "function") {
      window.gtag("event", "page_view", {
        page_title: title,
        page_location: window.location.href,
        page_path: pathname,
      });
    }
  }, [pathname]);
}
