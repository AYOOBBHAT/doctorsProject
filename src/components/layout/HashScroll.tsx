"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

function scrollToHash(hash: string, behavior: ScrollBehavior = "auto") {
  const id = hash.replace(/^#/, "").trim();
  if (!id) return false;

  const el = document.getElementById(id);
  if (!el) return false;

  // Prefer explicit window scroll so App Router top-resets are easier to re-apply.
  const top =
    el.getBoundingClientRect().top +
    window.scrollY -
    (Number.parseFloat(
      getComputedStyle(el).scrollMarginTop || "0",
    ) || 0);

  window.scrollTo({ top: Math.max(0, top), behavior });
  return true;
}

/**
 * Ensures in-page hash targets (e.g. `/#contact`) scroll into view after
 * hydration and soft navigations. Native hash scrolling can miss when the
 * target streams in after the initial paint, or when the router resets scroll.
 */
export function HashScroll() {
  const pathname = usePathname();
  const pendingHashRef = useRef("");

  useEffect(() => {
    let cancelled = false;
    const timeouts: number[] = [];

    if (window.location.hash || pendingHashRef.current) {
      history.scrollRestoration = "manual";
    }

    const run = (behavior: ScrollBehavior = "auto") => {
      if (cancelled) return;
      const hash = window.location.hash || pendingHashRef.current;
      if (!hash) return;
      if (scrollToHash(hash, behavior)) {
        pendingHashRef.current = "";
      }
    };

    const schedule = () => {
      run("auto");
      requestAnimationFrame(() => run("auto"));
      for (const ms of [50, 150, 400, 800, 1600]) {
        timeouts.push(window.setTimeout(() => run("auto"), ms));
      }
    };

    schedule();

    const onHashChange = () => schedule();
    const onPageShow = () => schedule();
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("pageshow", onPageShow);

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
      if (nextPath !== window.location.pathname) {
        // Cross-page hash link (e.g. Services → /#contact).
        pendingHashRef.current = anchor.hash;
        return;
      }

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
      window.removeEventListener("pageshow", onPageShow);
      document.removeEventListener("click", onClick);
    };
  }, [pathname]);

  return null;
}
