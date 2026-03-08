import { useEffect, useRef } from 'react';

/**
 * useIntersectionObserver
 * Adds 'visible' class to elements matching the given selector(s)
 * when they scroll into the viewport.
 * Now covers: .fade-in, .slide-left, .slide-right, .slide-left-stagger
 */
export function useIntersectionObserver(selector = '.fade-in', options = {}) {
  const observerRef = useRef(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observerRef.current?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px', ...options }
    );

    // Watch all animation classes at once
    const allSelectors = [
      selector,
      '.slide-left',
      '.slide-right',
      '.slide-left-stagger',
    ].join(', ');

    const elements = document.querySelectorAll(allSelectors);
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, [selector]);
}
