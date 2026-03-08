import { useEffect, useRef, useState } from 'react';
import styles from './TechCards.module.css';

const ArrowIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M4 10H16M16 10L10 4M16 10L10 16"
            stroke="currentColor" strokeWidth="1.5"
            strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const CARDS = [
    {
        id: 'card-mixed-reality',
        tag: '01 / Testing',
        title: 'Mixed Reality\nTesting Lab',
        body: 'Our proprietary simulation-physical fusion environment creates billions of edge cases, stress-testing every layer of the Vektor stack before a single mile is driven.',
        href: '#',
        stat: '10B+', statLabel: 'Edge cases simulated',
    },
    {
        id: 'card-ai-driver',
        tag: '02 / Core AI',
        title: 'The Vektor\nAI Driver',
        body: 'A multi-modal neural architecture that fuses camera, radar, and LiDAR feeds into a single, high-fidelity world model — processing over 2 terabytes of sensor data per hour.',
        href: '#',
        featured: true,
        stat: '2TB', statLabel: 'Sensor data / hour',
    },
    {
        id: 'card-fleet-os',
        tag: '03 / Platform',
        title: 'Fleet OS &\nRemote Hub',
        body: 'Centralized mission control for your entire autonomous fleet. Real-time telemetry, predictive routing, and instant human-in-the-loop override from anywhere in the world.',
        href: '#',
        stat: '99.97%', statLabel: 'Uptime SLA',
    },
];

/* ── 3D Tilt Card ── */
function TiltCard({ id, tag, title, body, href, featured, stat, statLabel }) {
    const cardRef = useRef(null);
    const glowRef = useRef(null);
    const [entered, setEntered] = useState(false);

    // IntersectionObserver — animate stat when card enters view
    useEffect(() => {
        if (!cardRef.current) return;
        const obs = new IntersectionObserver(
            ([e]) => { if (e.isIntersecting) { setEntered(true); obs.disconnect(); } },
            { threshold: 0.4 }
        );
        obs.observe(cardRef.current);
        return () => obs.disconnect();
    }, []);

    // Magnetic 3D tilt on mouse move
    const handleMouseMove = (e) => {
        const card = cardRef.current;
        if (!card) return;
        const { left, top, width, height } = card.getBoundingClientRect();
        const x = (e.clientX - left) / width - 0.5;  // -0.5 to 0.5
        const y = (e.clientY - top) / height - 0.5;
        const rotY = x * 14; // deg
        const rotX = -y * 10;
        card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`;

        // Move glow to cursor position
        if (glowRef.current) {
            glowRef.current.style.left = `${(x + 0.5) * 100}%`;
            glowRef.current.style.top = `${(y + 0.5) * 100}%`;
            glowRef.current.style.opacity = '1';
        }
    };

    const handleMouseLeave = () => {
        const card = cardRef.current;
        if (card) card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
        if (glowRef.current) glowRef.current.style.opacity = '0';
    };

    return (
        <article
            ref={cardRef}
            className={`${styles.card} ${featured ? styles.cardFeatured : ''} fade-in`}
            id={id}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {/* Cursor-following radial glow */}
            <div className={styles.cardGlow} ref={glowRef} aria-hidden="true" />

            {/* Magenta border trace (CSS animation on hover) */}
            <div className={styles.borderTrace} aria-hidden="true" />

            <div className={styles.tag}>{tag}</div>

            <h3 className={styles.title}>
                {title.split('\n').map((line, i) => (
                    <span key={i}>{line}{i === 0 && <br />}</span>
                ))}
            </h3>

            <p className={styles.body}>{body}</p>

            {/* Animated stat badge */}
            <div className={`${styles.statBadge} ${entered ? styles.statVisible : ''}`}>
                <span className={styles.statNum}>{stat}</span>
                <span className={styles.statLabel}>{statLabel}</span>
            </div>

            <a href={href} className={styles.cta}
                aria-label={`Learn more about ${title.replace('\n', ' ')}`}>
                <span className={styles.circleArrow}><ArrowIcon /></span>
                <span>Learn more</span>
            </a>
        </article>
    );
}

export default function TechCards() {
    return (
        <section className={styles.section} id="tech-cards" aria-label="Core technologies">
            <div className={styles.grid}>
                {CARDS.map(card => <TiltCard key={card.id} {...card} />)}
            </div>
        </section>
    );
}
