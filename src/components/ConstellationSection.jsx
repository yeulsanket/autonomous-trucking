import { useEffect, useRef } from 'react';
import styles from './ConstellationSection.module.css';

const CARDS = [
    // tx, ty are final pixel offsets from the center of the section
    { id: 'card-1', img: '/assets/hero.png', tx: -380, ty: -220, w: 240, h: 160, rot: -8 },
    { id: 'card-2', img: '/assets/engineers.png', tx: -420, ty: 180, w: 180, h: 240, rot: 5 },
    { id: 'card-3', img: '/assets/roadscape.png', tx: 400, ty: -200, w: 200, h: 140, rot: 12 },
    { id: 'card-4', img: '/assets/aerial.png', tx: 380, ty: 220, w: 160, h: 220, rot: -5 },
    { id: 'card-5', img: '/assets/highway-dusk.png', tx: 0, ty: -320, w: 260, h: 150, rot: 0 },
    { id: 'card-6', img: '/assets/lidar.png', tx: 0, ty: 320, w: 220, h: 140, rot: -2 },
];

export default function ConstellationSection() {
    const sectionRef = useRef(null);
    const rafRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
            rafRef.current = requestAnimationFrame(() => {
                if (!sectionRef.current) return;

                const rect = sectionRef.current.getBoundingClientRect();
                const viewportHeight = window.innerHeight;

                // progress: 0 when entering viewport, 1 when section is centered
                let progress = (viewportHeight - rect.top) / (viewportHeight + rect.height * 0.4);
                progress = Math.max(0, Math.min(1, progress));

                // Use a "Power 2" easing for a snappy bloom effect
                const easeProgress = 1 - Math.pow(1 - progress, 2);

                const cardElements = sectionRef.current.querySelectorAll(`.${styles.card}`);
                cardElements.forEach((el, i) => {
                    const config = CARDS[i];

                    // Animate from (0,0) center to target (tx, ty)
                    const curX = config.tx * easeProgress;
                    const curY = config.ty * easeProgress;

                    // Rotate slightly as they move out
                    const curRot = config.rot * easeProgress;

                    // Start small and translucent
                    const scale = 0.4 + (0.6 * easeProgress);
                    const opacity = progress < 0.1 ? 0 : (progress - 0.1) * 1.5;

                    el.style.transform = `translate(calc(-50% + ${curX}px), calc(-50% + ${curY}px)) scale(${scale}) rotate(${curRot}deg)`;
                    el.style.opacity = Math.min(1, opacity);
                });
            });
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', handleScroll);
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, []);

    return (
        <section className={styles.section} id="technology" aria-label="Technology overview" ref={sectionRef}>
            {/* Centered grid container where all cards start stacked */}
            <div className={styles.grid} aria-hidden="true">
                {CARDS.map(({ id, img, w, h }) => (
                    <div
                        key={id}
                        className={styles.card}
                        style={{ width: `${w}px`, height: `${h}px` }}
                    >
                        <img src={img} alt="" />
                    </div>
                ))}
            </div>

            {/* Central "Mid Poster" text block — Z-index is highest */}
            <div className={`${styles.textBlock} fade-in`}>
                <p className="overline">Our Approach</p>
                <blockquote className={styles.quote}>
                    "We don't simulate the world. We <em>operate</em> in it — building AI that
                    reasons, adapts, and acts with the precision and judgement of the world's
                    finest driver."
                </blockquote>
                <p className={styles.body}>
                    Vektor's physical AI platform is trained not on virtual environments alone,
                    but on hundreds of millions of real miles. Our system perceives, predicts,
                    and performs — across every weather condition, road type, and edge case
                    freight demands.
                </p>
                <a href="#tech-cards" className="text-link" id="exploreAIBtn">
                    Explore our AI platform →
                </a>
            </div>
        </section>
    );
}
