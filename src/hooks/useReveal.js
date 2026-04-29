import { useEffect, useRef } from "react";

/**
 * useReveal — attaches IntersectionObserver to a container ref.
 * Any child element with class "reveal" inside that container
 * will receive class "visible" when it enters the viewport.
 *
 * Usage:
 *   const ref = useReveal();
 *   <section ref={ref}>
 *     <div className="reveal reveal-d1">...</div>
 *   </section>
 */
export function useReveal(threshold = 0.12) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target); // animate once
          }
        });
      },
      { threshold }
    );

    el.querySelectorAll(".reveal").forEach((node) => observer.observe(node));

    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}
