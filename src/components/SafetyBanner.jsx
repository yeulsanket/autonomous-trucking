import { Fragment, useRef } from 'react';
import styles from './SafetyBanner.module.css';

const STATS = [
    { num: '10M+', label: 'Autonomous miles' },
    { num: '99.97%', label: 'Uptime reliability' },
    { num: '0', label: 'At-fault incidents' },
];

export default function SafetyBanner() {
    const sectionRef = useRef(null);

    return (
        <section className={styles.section} id="safety" aria-label="Safety standards" ref={sectionRef}>
            {/* Background image */}
            <div className={styles.bg}>
                <img src="/assets/highway-dusk.png" alt="Trucks on a highway at dusk" />
                <div className={styles.overlay} aria-hidden="true" />
            </div>

            {/* Content */}
            <div className={styles.inner}>
                <div className={`${styles.text} slide-left`}>
                    <p className="overline overline--light">Safety Standard</p>
                    <h2 className={styles.headline}>
                        The industry's most<br />rigorous safety framework
                    </h2>
                    <p className={styles.body}>
                        Our safety case is independently audited, publicly disclosed, and exceeds
                        regulatory requirements in every jurisdiction we operate.
                    </p>
                    <a href="#" className="btn-magenta" id="safetyReportBtn">
                        Read our safety report →
                    </a>
                </div>

                <div className={`${styles.stats} slide-left-stagger`} aria-label="Safety statistics">
                    {STATS.map(({ num, label }, i) => (
                        <Fragment key={label}>
                            <div className={styles.stat}>
                                <span className={styles.statNum}>{num}</span>
                                <span className={styles.statLabel}>{label}</span>
                            </div>
                            {i < STATS.length - 1 && (
                                <div className={styles.divider} aria-hidden="true" />
                            )}
                        </Fragment>
                    ))}
                </div>
            </div>
        </section>
    );
}
