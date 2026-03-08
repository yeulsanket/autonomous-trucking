import { useEffect, useRef, useState } from 'react';
import styles from './PageLoader.module.css';

export default function PageLoader() {
    const [visible, setVisible] = useState(true);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        // Animate progress bar quickly then reveal page
        let raf;
        let p = 0;
        const tick = () => {
            p += p < 70 ? 1.8 : p < 90 ? 0.4 : 0.2;
            setProgress(Math.min(100, p));
            if (p < 100) {
                raf = requestAnimationFrame(tick);
            } else {
                setTimeout(() => setVisible(false), 420);
            }
        };
        // Small initial delay for drama
        const timer = setTimeout(() => { raf = requestAnimationFrame(tick); }, 200);
        return () => { clearTimeout(timer); cancelAnimationFrame(raf); };
    }, []);

    if (!visible) return null;

    return (
        <div className={`${styles.loader} ${progress >= 100 ? styles.loaderOut : ''}`}>
            {/* Brand mark */}
            <div className={styles.brand}>
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                    <polygon points="18,2 34,32 2,32" fill="none" stroke="#e8007d" strokeWidth="2" />
                    <polygon points="18,10 28,28 8,28" fill="#e8007d" opacity="0.5" />
                </svg>
                <span className={styles.brandName}>VEKTOR</span>
            </div>

            {/* Progress bar */}
            <div className={styles.progressBar}>
                <div className={styles.progressFill} style={{ width: `${progress}%` }} />
            </div>

            {/* Percentage */}
            <span className={styles.pct}>{Math.floor(progress)}%</span>
        </div>
    );
}
