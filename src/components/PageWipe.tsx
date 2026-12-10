import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";

export function PageWipe() {
  const path = useRouterState({ select: s => s.location.pathname });
  const first = useRef(true);
  const [run, setRun] = useState(0);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setRun(r => r + 1);
  }, [path]);
  return <div key={run} aria-hidden="true" className={run ? "page-wipe is-on" : "page-wipe"} />;
}
