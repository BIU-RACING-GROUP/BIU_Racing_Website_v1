import { useEffect, useState } from "react";
import { PAGES, pageFromPath, pageHref } from "./routes.js";
import { meta } from "./seo.js";

export { PAGES, pageHref };

function readRoute() {
  return {
    page: pageFromPath(window.location.pathname) || "home",
    section: window.location.hash.slice(1),
  };
}

// Every page is a real address with its own HTML file. Once the app is running,
// links between pages switch without a full reload.
export function usePage(initialPage) {
  const [route, setRoute] = useState(() =>
    initialPage ? { page: initialPage, section: "" } : readRoute()
  );

  useEffect(() => {
    function onClick(e) {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest?.("a[href]");
      if (!link || link.target || link.origin !== window.location.origin) return;
      if (!pageFromPath(link.pathname)) return;
      e.preventDefault();
      if (link.href !== window.location.href) window.history.pushState(null, "", link.href);
      setRoute(readRoute());
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    function onPopState() {
      setRoute(readRoute());
    }
    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onPopState);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  // runs after the new page has rendered, so its sections exist
  useEffect(() => {
    document.title = meta[route.page].title;
    document.documentElement.lang = meta[route.page].lang || "en";
    if (route.section) {
      document.getElementById(route.section)?.scrollIntoView({ behavior: "instant" });
    }
  }, [route]);

  return route.page;
}
