'use client';

import { useEffect, useRef, useState } from 'react';

/* ── Progress Rail ─────────────────────────────────────
   Slow vertical measurement marker that fills as the page
   progresses. Surveyor-scale inspired. Uses the CSS
   .sqs-progress-rail and .sqs-progress-rail-fill classes
   from globals.css. Self-contained — no props needed.
*/

export function ProgressRail() {
  const [progress, setProgress] = useState(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
      setProgress(pct);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div className="sqs-progress-rail" aria-hidden="true">
      <div
        className="sqs-progress-rail-fill"
        style={{ height: `${progress * 100}%` }}
      />
    </div>
  );
}
