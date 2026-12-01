"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function scrollToHash(hash: string, behavior: ScrollBehavior = "smooth") {
  const id = hash.replace(/^#/, "").trim();
  if (!id) return false;

  const el = document.getElementById(id);
  if (!el) return false;

  el.scrollIntoView({ behavior, block: "start" });
  return true;
}

/**
 * Ensures in-page hash targets (e.g. `/#contact`) scroll into view after
 * hydration and soft navigations. Native hash scrolling can miss when the
 * target streams in after the initial paint.
 */
export function HashScroll() {
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;
    const timeouts: number[] = [];

    const run = (behavior: ScrollBehavior = "smooth") => {
      if (cancelled) return;
      scrollToHash(window.location.hash, behavior);
    };

    // Instant first attempt avoids a visible jump from the hero after load.
    run("auto");
    timeouts.push(window.setTimeout(() => run("auto"), 100));
    timeouts.push(window.setTimeout(() => run("smooth"), 450));
    timeouts.push(window.setTimeout(() => run("smooth"), 1000));

    const onHashChange = () => run("smooth");
    window.addEventListener("hashchange", onHashChange);

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest("a");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (!anchor.hash || anchor.target === "_blank") return;
      if (anchor.origin !== window.location.origin) return;

      const nextPath = anchor.pathname || "/";
      if (nextPath !== window.location.pathname) return;

      // Same-page hash links: Next soft-nav may skip native scroll.
      timeouts.push(
        window.setTimeout(() => {
          scrollToHash(anchor.hash, "smooth");
        }, 0),
      );
    };
    document.addEventListener("click", onClick);

    return () => {
      cancelled = true;
      timeouts.forEach((id) => window.clearTimeout(id));
      window.removeEventListener("hashchange", onHashChange);
      document.removeEventListener("click", onClick);
    };
  }, [pathname]);

  return null;
}
