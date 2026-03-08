import { useEffect, useRef } from 'react';

/**
 * useParallax
 * Applies a translateY parallax effect to elements with data-speed attribute.
 */
export function useParallax(selector = '.parallax-card') {
    const rafRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
            rafRef.current = requestAnimationFrame(() => {
                const scrollY = window.scrollY;
                document.querySelectorAll(selector).forEach((el) => {
                    const speed = parseFloat(el.dataset.speed || 0);
                    el.style.transform = `translateY(${scrollY * speed}px)`;
                });
            });
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', handleScroll);
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, [selector]);
}
