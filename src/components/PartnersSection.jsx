import { useEffect, useRef } from 'react';
import styles from './PartnersSection.module.css';

const LOGOS = [
    'FreightCo', 'Apex Logistics', 'Northwest Transport',
    'Continental Cargo', 'Meridian Freight', 'Summit Haulers',
    'TruckLine Pro', 'Atlas Freight', 'Pacific Cargo',
];

export default function PartnersSection() {
    const trackRef = useRef(null);
    const xRef = useRef(0);
    const rafRef = useRef(null);

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;
        const tick = () => {
            xRef.current -= 0.45;
            if (Math.abs(xRef.current) >= track.scrollWidth / 2) xRef.current = 0;
            track.style.transform = `translateX(${xRef.current}px)`;
            rafRef.current = requestAnimationFrame(tick);
        };
        rafRef.current = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(rafRef.current);
    }, []);

    const doubled = [...LOGOS, ...LOGOS];

    return (
        <section className={styles.section} id="partners" aria-label="Trusted partners">
            <div className={styles.inner}>
                <p className={`${styles.eyebrow} slide-left`}>
                    Trusted by industry leaders
                </p>

                {/* Infinite marquee */}
                <div className={styles.marqueeWrap} aria-label="Partner logos">
                    <div className={styles.fadeLeft} aria-hidden="true" />
                    <div className={styles.fadeRight} aria-hidden="true" />
                    <div className={styles.track} ref={trackRef}>
                        {doubled.map((name, i) => (
                            <span key={i} className={styles.logo}>{name}</span>
                        ))}
                    </div>
                </div>

                {/* Single testimonial */}
                <div className={`${styles.testimonial} slide-left`}>
                    <blockquote className={styles.quote}>
                        "Vektor's system is unlike anything else in the market today.
                        The reliability, safety record, and operational intelligence gave us
                        the confidence to scale our autonomous fleet from 5 trucks to 200
                        in under eight months."
                    </blockquote>
                    <footer className={styles.attribution}>
                        <div className={styles.avatar}>JM</div>
                        <div>
                            <cite className={styles.name}>James Mercer</cite>
                            <p className={styles.role}>CEO, Apex Logistics Group</p>
                        </div>
                    </footer>
                </div>
            </div>
        </section>
    );
}
