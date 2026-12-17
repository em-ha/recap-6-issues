import { useEffect, useState } from "react";

import Navigation from "./Navigation";

// two points, so the header does not flicker around one of them
const COMPACT_AFTER = 100;
const LARGE_WITHIN = 10;

export default function Header() {
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    function onScroll() {
      setIsCompact((compact) =>
        compact ? window.scrollY > LARGE_WITHIN : window.scrollY > COMPACT_AFTER
      );
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={isCompact ? "header compact" : "header"}>
      <h1>Art Gallery</h1>
      <Navigation />
    </header>
  );
}
