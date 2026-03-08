import styles from './PlatformBento.module.css';

const FEATURES = [
    {
        id: 'ai-driver',
        tag: 'CORE AI',
        title: 'The AI Driver',
        desc: 'A multi-modal neural architecture processing 2TB sensor data per hour.',
        img: '/assets/truck-cab.png',
        size: 'large' // 2x2
    },
    {
        id: 'safety',
        tag: 'RELIABILITY',
        title: 'Safety First',
        desc: 'Zero at-fault incidents over 10M miles.',
        img: '/assets/aerial.png',
        size: 'small1' // 1x1
    },
    {
        id: 'fleet-os',
        tag: 'OPERATIONS',
        title: 'Fleet OS',
        desc: 'Mission control for national fleets.',
        img: '/assets/engineers.png',
        size: 'small2' // 1x1
    },
    {
        id: 'testing',
        tag: 'SIMULATION',
        title: 'Testing Lab',
        desc: 'Billions of simulated edge cases.',
        img: '/assets/roadscape.png',
        size: 'wide' // 2x1
    },
    {
        id: 'scale',
        tag: 'NETWORK',
        title: 'Scale',
        desc: 'One route to the continent.',
        img: '/assets/highway-dusk.png',
        size: 'small3' // 1x1
    }
];

export default function PlatformBento() {
    return (
        <section className={styles.section} id="platform">
            <div className={styles.inner}>
                <header className={`${styles.header} slide-left`}>
                    <span className={styles.eyebrow}>The Ecosystem</span>
                    <h2 className={styles.headline}>Precision at scale.</h2>
                </header>

                <div className={styles.grid}>
                    {FEATURES.map((f, i) => (
                        <div
                            key={f.id}
                            className={`${styles.card} ${styles[f.size]} fade-in`}
                            style={{ transitionDelay: `${i * 0.1}s` }}
                        >
                            <img src={f.img} alt="" className={styles.bgImg} />
                            <div className={styles.overlay} />
                            <div className={styles.content}>
                                <span className={styles.tag}>{f.tag}</span>
                                <h3 className={styles.title}>{f.title}</h3>
                                <p className={styles.desc}>{f.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
