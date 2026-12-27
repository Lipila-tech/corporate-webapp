import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';

const ScrollCue: React.FC = () => {
  const [atBottom, setAtBottom] = useState(false);
  const [canScroll, setCanScroll] = useState(false);

  useEffect(() => {
    const updateScrollState = () => {
      const { scrollHeight, scrollTop, clientHeight } = document.documentElement;
      setCanScroll(scrollHeight > clientHeight + 24);
      setAtBottom(scrollTop + clientHeight >= scrollHeight - 24);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);

    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  if (!canScroll) return null;

  const Icon = atBottom ? ArrowUp : ArrowDown;

  return (
    <button
      type="button"
      onClick={() => {
        if (atBottom) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }

        window.scrollBy({ top: window.innerHeight * 0.8, behavior: 'smooth' });
      }}
      aria-label={atBottom ? 'Scroll back to top' : 'Scroll down to see more content'}
      title={atBottom ? 'Back to top' : 'More content below'}
      className="fixed bottom-24 left-4 sm:left-6 z-40 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2"
    >
      <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
    </button>
  );
};

export default ScrollCue;
