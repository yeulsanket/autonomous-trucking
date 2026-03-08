import { useEffect, useRef, useState } from 'react';
import styles from './CustomCursor.module.css';

export default function CustomCursor() {
    const mainCursor = useRef(null);
    const secondaryCursor = useRef(null);
    const [isHovering, setIsHovering] = useState(false);
    const [isHidden, setIsHidden] = useState(true);

    useEffect(() => {
        const onMouseMove = (e) => {
            const { clientX, clientY } = e;
            setIsHidden(false);

            // Move main dot instantly
            if (mainCursor.current) {
                mainCursor.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`;
            }

            // Move secondary circle with a slight lag (handled by CSS transition for simplicity, or lerp for complexity)
            if (secondaryCursor.current) {
                secondaryCursor.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`;
            }
        };

        const onMouseEnter = () => setIsHidden(false);
        const onMouseLeave = () => setIsHidden(true);

        const onHoverStart = (e) => {
            const target = e.target;
            const isClickable = target.closest('a, button, [role="button"], input, select');
            if (isClickable) setIsHovering(true);
        };

        const onHoverEnd = () => setIsHovering(false);

        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mouseenter', onMouseEnter);
        window.addEventListener('mouseleave', onMouseLeave);
        window.addEventListener('mouseover', onHoverStart);
        window.addEventListener('mouseout', onHoverEnd);

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mouseenter', onMouseEnter);
            window.removeEventListener('mouseleave', onMouseLeave);
            window.removeEventListener('mouseover', onHoverStart);
            window.removeEventListener('mouseout', onHoverEnd);
        };
    }, []);

    return (
        <>
            <div
                ref={mainCursor}
                className={`${styles.mainCursor} ${isHidden ? styles.hidden : ''}`}
            />
            <div
                ref={secondaryCursor}
                className={`${styles.secondaryCursor} ${isHovering ? styles.hovering : ''} ${isHidden ? styles.hidden : ''}`}
            />
        </>
    );
}
