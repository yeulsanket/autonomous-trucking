import { useState, useEffect } from 'react';
import styles from './Loader.module.css';

export default function Loader({ onComplete }) {
    const [percent, setPercent] = useState(0);
    const [isExiting, setIsExiting] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setPercent(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(() => setIsExiting(true), 500);
                    setTimeout(onComplete, 1200);
                    return 100;
                }
                // Random increments for a more organic feel
                const inc = Math.floor(Math.random() * 15) + 5;
                return Math.min(100, prev + inc);
            });
        }, 120);

        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <div className={`${styles.overlay} ${isExiting ? styles.exit : ''}`}>
            <div className={styles.content}>
                <div className={styles.brand}>
                    <svg width="60" height="60" viewBox="0 0 36 36" fill="none">
                        <polygon points="18,3 33,30 3,30" fill="none" stroke="var(--magenta)" strokeWidth="2" />
                        <path d="M18 12L24 27H12L18 12Z" fill="var(--magenta)" />
                    </svg>
                    <span className={styles.brandName}>VEKTOR</span>
                </div>
                <div className={styles.counterWrap}>
                    <span className={styles.counter}>{percent}%</span>
                    <div className={styles.progressBar}>
                        <div className={styles.progressFill} style={{ width: `${percent}%` }} />
                    </div>
                </div>
            </div>
            {/* Curtain panels for the reveal */}
            <div className={styles.curtainTop} />
            <div className={styles.curtainBottom} />
        </div>
    );
}
