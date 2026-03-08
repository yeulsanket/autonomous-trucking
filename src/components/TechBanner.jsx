import { useState } from 'react';
import styles from './TechBanner.module.css';

const PANELS = [
    {
        id: 'p1',
        img: '/assets/truck-cab.png',
        tag: '01',
        label: 'AI Driver',
        sub: 'The brain behind every haul',
    },
    {
        id: 'p2',
        img: '/assets/roadscape.png',
        tag: '02',
        label: 'Testing Lab',
        sub: 'Billions of simulated edge cases',
    },
    {
        id: 'p3',
        img: '/assets/engineers.png',
        tag: '03',
        label: 'Fleet OS',
        sub: 'Mission control for your fleet',
    },
    {
        id: 'p4',
        img: '/assets/aerial.png',
        tag: '04',
        label: 'Safety First',
        sub: 'Zero at-fault incidents on record',
    },
    {
        id: 'p5',
        img: '/assets/highway-dusk.png',
        tag: '05',
        label: 'Scale',
        sub: 'From one route to the entire country',
    },
];

export default function TechBanner() {
    const [active, setActive] = useState(null);

    return (
        <section className={styles.section} aria-label="Technology gateway" id="technology-gateway">
            {/* Section header */}
            <div className={styles.header}>
                <p className="overline">The Platform</p>
                <h2 className={styles.headline}>The technology behind the brand</h2>
            </div>

            {/* Flex accordion panels */}
            <div
                className={styles.panels}
                onMouseLeave={() => setActive(null)}
            >
                {PANELS.map(({ id, img, tag, label, sub }) => {
                    const isActive = active === id;
                    const isInactive = active !== null && !isActive;

                    return (
                        <div
                            key={id}
                            className={`${styles.panel} ${isActive ? styles.panelActive : ''} ${isInactive ? styles.panelInactive : ''}`}
                            onMouseEnter={() => setActive(id)}
                        >
                            {/* Background image */}
                            <img
                                src={img}
                                alt={label}
                                className={styles.panelImg}
                            />
                            {/* Dark gradient overlay */}
                            <div className={styles.panelOverlay} aria-hidden="true" />

                            {/* Vertical tag — always visible */}
                            <span className={styles.verticalTag} aria-hidden="true">{tag}</span>

                            {/* Content — slides up on hover */}
                            <div className={`${styles.panelContent} ${isActive ? styles.panelContentVisible : ''}`}>
                                <p className={styles.panelSub}>{sub}</p>
                                <h3 className={styles.panelLabel}>{label}</h3>
                                <a href="#tech-cards" className={styles.panelCTA} id={`techCta-${id}`}>
                                    Explore →
                                </a>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
