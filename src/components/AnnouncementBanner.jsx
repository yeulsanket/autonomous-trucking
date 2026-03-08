import { useState, useEffect } from 'react';
import styles from './AnnouncementBanner.module.css';

export default function AnnouncementBanner() {
    const [visible, setVisible] = useState(true);

    // Respect dismissed state across refreshes
    useEffect(() => {
        const dismissed = sessionStorage.getItem('vk_banner_dismissed');
        if (dismissed) setVisible(false);
    }, []);

    const dismiss = () => {
        setVisible(false);
        sessionStorage.setItem('vk_banner_dismissed', '1');
    };

    if (!visible) return null;

    return (
        <div className={styles.banner} role="banner" aria-live="polite">
            <span className={styles.dot} aria-hidden="true" />
            <p className={styles.text}>
                Vektor completes 10 million autonomous miles on public U.S. roads —{' '}
                <a href="#insights" className={styles.link}>Read the announcement →</a>
            </p>
            <button
                className={styles.close}
                onClick={dismiss}
                aria-label="Dismiss announcement"
                id="bannerCloseBtn"
            >
                ✕
            </button>
        </div>
    );
}
