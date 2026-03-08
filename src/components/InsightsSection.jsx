import styles from './InsightsSection.module.css';

const ARTICLES = [
    {
        id: 'insight-1',
        img: '/assets/hero.png',
        alt: 'Autonomous truck on open highway',
        tag: 'Milestone',
        display: 'Feb 14, 2026',
        date: '2026-02-14',
        title: '10 Million Miles: What We Learned From the World\'s Longest Autonomous Haul',
        href: '#',
    },
    {
        id: 'insight-2',
        img: '/assets/engineers.png',
        alt: 'Engineers working in facility',
        tag: 'Research',
        display: 'Jan 28, 2026',
        date: '2026-01-28',
        title: 'Beyond Simulation: How Physical AI Outperforms Virtual-Only Training',
        href: '#',
    },
    {
        id: 'insight-3',
        img: '/assets/aerial.png',
        alt: 'Aerial view of autonomous truck',
        tag: 'Policy',
        display: 'Jan 10, 2026',
        date: '2026-01-10',
        title: 'Working With Regulators: Our Framework for Transparent Autonomous Operations',
        href: '#',
    },
];

export default function InsightsSection() {
    return (
        <section className={styles.section} id="insights">
            <div className={styles.inner}>
                {/* Header Section */}
                <header className={`${styles.header} slide-left`}>
                    <div className={styles.headerLeft}>
                        <span className={styles.eyebrow}>Deep Dives</span>
                        <h2 className={styles.title}>Strategic Insights</h2>
                    </div>
                    <a href="#" className={styles.viewAll} id="viewAllInsightsBtn">
                        Explore the Archive
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                    </a>
                </header>

                {/* Article Grid */}
                <div className={styles.grid}>
                    {ARTICLES.map(({ id, img, tag, display, date, title, href }, i) => (
                        <article key={id} className={`${styles.card} slide-left`} style={{ transitionDelay: `${i * 0.1}s` }}>
                            <a href={href} className={styles.cardLink}>
                                <div className={styles.imageContainer}>
                                    <img src={img} alt="" className={styles.cardImg} />
                                    <div className={styles.tagBadge}>{tag}</div>
                                </div>
                                <div className={styles.content}>
                                    <time className={styles.cardDate} dateTime={date}>{display}</time>
                                    <h3 className={styles.cardTitle}>{title}</h3>
                                    <div className={styles.readMore}>
                                        <span>Read Article</span>
                                        <div className={styles.line}></div>
                                    </div>
                                </div>
                            </a>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
