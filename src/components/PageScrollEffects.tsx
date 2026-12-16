import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

/** Shared, presentation-only scroll motion; never hides controls or transforms sticky layouts. */
export function PageScrollEffects() {
  const path = useRouterState({ select: state => state.location.pathname });
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty("--page-progress", String(distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0));
    };
    const onScroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); };
    const elements = Array.from(document.querySelectorAll<HTMLElement>("main h2, main article, main .price-card, main .team-dept, main .donate-card, main .faq-item, main .about-packaging, main .editorial-band > .section-shell"))
      .filter(element => !element.closest(".reveal, .star-experience, .showcase-track") && element.getBoundingClientRect().top >= window.innerHeight - 40);
    // Animate only a decorative accent on editorial headings, never their existing reveal or controls.
    const accents = Array.from(document.querySelectorAll<HTMLElement>("main h2.section-title"))
      .filter(element => !element.closest(".star-experience, .showcase, .flavor-band, .price-card, .blender-studio, .care-page") && element.getBoundingClientRect().top >= window.innerHeight - 40);
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add("scroll-arrived");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.08 });
    if (!reduced.matches) elements.forEach(element => {
      element.classList.add("scroll-entry");
      const siblings = element.parentElement ? Array.from(element.parentElement.children) : [];
      element.style.setProperty("--scroll-delay", `${Math.min(siblings.indexOf(element), 3) * 60}ms`);
      observer.observe(element);
    });
    if (!reduced.matches) accents.forEach(element => {
      element.classList.add("scroll-accent");
      observer.observe(element);
    });
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      observer.disconnect(); cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll);
      elements.forEach(element => { element.classList.remove("scroll-entry", "scroll-arrived"); element.style.removeProperty("--scroll-delay"); });
      accents.forEach(element => { element.classList.remove("scroll-accent", "scroll-arrived"); });
    };
  }, [path]);
  return <div className="page-scroll-progress" aria-hidden="true"><span /></div>;
}