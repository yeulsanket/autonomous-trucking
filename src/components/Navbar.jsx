import { useState, useEffect, useRef } from 'react';
import styles from './Navbar.module.css';

const VektorLogo = () => (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M4 24L16 8L28 24H4Z" fill="currentColor" />
        <rect x="11" y="18" width="10" height="6" rx="1" fill="#e8007d" />
    </svg>
);

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const menuRef = useRef(null);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Close menu on outside click
    useEffect(() => {
        if (!menuOpen) return;
        const handler = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, [menuOpen]);

    // Lock body scroll when menu open
    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [menuOpen]);

    const handleNavLink = (e) => {
        setMenuOpen(false);
    };

    return (
        <>
            <nav
                className={`${styles.nav} ${scrolled ? styles.navScrolled : ''}`}
                aria-label="Main navigation"
            >
                <div className={styles.inner}>
                    <a href="#hero" className={styles.logo} aria-label="Vektor home">
                        <VektorLogo />
                        <span className={styles.wordmark}>VEKTOR</span>
                    </a>

                    <div className={styles.center}>
                        <span className={styles.pageIndicator}>Home</span>
                    </div>

                    <button
                        className={`${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ''}`}
                        onClick={() => setMenuOpen((v) => !v)}
                        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={menuOpen}
                        aria-controls="mobileNavMenu"
                        id="hamburgerBtn"
                    >
                        <span className={styles.line} />
                        <span className={styles.line} />
                        <span className={`${styles.line} ${styles.lineShort}`} />
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <div
                className={`${styles.overlay} ${menuOpen ? styles.overlayOpen : ''}`}
                id="mobileNavMenu"
                role="dialog"
                aria-label="Navigation menu"
                aria-hidden={!menuOpen}
                ref={menuRef}
            >
                <nav className={styles.mobileLinks}>
                    {[
                        { href: '#technology', label: 'Technology' },
                        { href: '#safety', label: 'Safety' },
                        { href: '#partners', label: 'Partners' },
                        { href: '#insights', label: 'Insights' },
                        { href: '#contact', label: 'Contact' },
                    ].map(({ href, label }) => (
                        <a
                            key={href}
                            href={href}
                            className={styles.mobileLink}
                            onClick={handleNavLink}
                        >
                            {label}
                        </a>
                    ))}
                </nav>
                <div className={styles.mobileFooter}>
                    <span className={styles.mobileTagline}>Built to think. Born to haul.</span>
                </div>
            </div>
        </>
    );
}
