import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export const ScrollToTop = () => {
  const location = useLocation();

  useEffect(() => {
    // 1. Disable browser's automatic scroll restoration which retains scrolled-down position
    if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const resetScroll = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    resetScroll();

    // 2. Multi-stage execution to guarantee top position across Framer Motion transitions and React 18 mounts
    const frameId = requestAnimationFrame(resetScroll);
    const timer1 = setTimeout(resetScroll, 20);
    const timer2 = setTimeout(resetScroll, 80);

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [location.pathname, location.search, location.hash, location.key]);

  // 3. Global click listener for in-page navigation links
  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest("a");
      if (target) {
        const href = target.getAttribute("href");
        if (href && !href.startsWith("http") && !href.startsWith("mailto") && !href.startsWith("tel")) {
          window.scrollTo({ top: 0, left: 0, behavior: "instant" });
          document.documentElement.scrollTop = 0;
          document.body.scrollTop = 0;
        }
      }
    };

    document.addEventListener("click", handleDocumentClick, { passive: true });
    return () => {
      document.removeEventListener("click", handleDocumentClick);
    };
  }, []);

  return null;
};

export default ScrollToTop;
