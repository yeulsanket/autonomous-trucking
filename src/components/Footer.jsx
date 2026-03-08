import styles from './Footer.module.css';

const NAV_COLS = [
    { heading: 'Company', links: ['About', 'Careers', 'Press', 'Contact'] },
    { heading: 'Platform', links: ['AI Driver', 'Fleet OS', 'Safety', 'Research'] },
    { heading: 'Legal', links: ['Privacy', 'Terms', 'Disclosure'] },
];

export default function Footer() {
    return (
        <footer className={styles.footer} id="contact">
            <div className={styles.inner}>
                <div className={styles.topSection}>
                    {/* Brand & Mission */}
                    <div className={`${styles.brandSection} slide-left`}>
                        <div className={styles.brand}>
                            <svg width="40" height="40" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                                <polygon points="18,3 33,30 3,30" fill="none" stroke="var(--magenta)" strokeWidth="2.5" />
                                <polygon points="18,12 26,27 10,27" fill="var(--magenta)" opacity="0.8" />
                            </svg>
                            <span className={styles.brandName}>VEKTOR</span>
                        </div>
                        <p className={styles.mission}>
                            Pioneering the future of freight with Physical AI that thinks, learns, and hauls.
                        </p>
                    </div>

                    {/* Navigation */}
                    <nav className={styles.navGrid}>
                        {NAV_COLS.map(({ heading, links }, i) => (
                            <div key={heading} className={`${styles.col} slide-left`} style={{ transitionDelay: `${0.1 + i * 0.1}s` }}>
                                <h4 className={styles.colHeading}>{heading}</h4>
                                <ul className={styles.linkList}>
                                    {links.map(label => (
                                        <li key={label}>
                                            <a href="#" className={styles.link}>{label}</a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </nav>
                </div>

                <div className={styles.middleSection}>
                    <div className={`${styles.newsletter} slide-left`}>
                        <h4 className={styles.newsletterTitle}>Get the latest from Vektor</h4>
                        <form className={styles.newsletterForm} onSubmit={e => e.preventDefault()}>
                            <input type="email" placeholder="email@address.com" className={styles.input} />
                            <button type="submit" className={styles.inputBtn}>
                                Subscribe
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                            </button>
                        </form>
                    </div>
                    <div className={styles.socialGrid}>
                        {['LinkedIn', 'Twitter', 'YouTube', 'Instagram'].map(s => (
                            <a key={s} href="#" className={styles.socialLink}>{s}</a>
                        ))}
                    </div>
                </div>

                <div className={styles.bottomBar}>
                    <div className={styles.legal}>
                        <span>© 2026 Vektor Technologies, Inc.</span>
                        <span className={styles.sep}>/</span>
                        <span>Built in San Francisco</span>
                    </div>
                    <a href="mailto:intelligence@vektor.ai" className={styles.contactEmail}>
                        intelligence@vektor.ai
                    </a>
                </div>
            </div>
        </footer>
    );
}
