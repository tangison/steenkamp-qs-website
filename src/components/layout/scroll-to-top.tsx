'use client';

import { useState, useEffect } from 'react';

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // Show button after scrolling 600px down
      setVisible(window.scrollY > 600);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Don't render if not visible
  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className="fixed bottom-6 right-6 z-40 bg-sqs-green text-sqs-ink w-12 h-12 rounded-full shadow-lg shadow-sqs-green/30 hover:bg-[#7BB52A] transition-all duration-300 flex items-center justify-center animate-fade-in-up"
    >
      <svg
        className="w-5 h-5"
        viewBox="0 0 256 256"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M207.39 115.06A8 8 0 00192 104h-56V56a8 8 0 00-16 0v48H64a8 8 0 00-15.39 11.06l72 80a8 8 0 0011.38 0l72-80a8 8 0 00.01-11.06zM128 200a8 8 0 00-8 8v16a8 8 0 0016 0v-16a8 8 0 00-8-8z" />
      </svg>
    </button>
  );
}
