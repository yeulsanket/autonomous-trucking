import { useState, useRef, useEffect } from 'react';
import { useScramble } from '../hooks/useScramble';
import styles from './SplitSection.module.css';

/* ─── Scrambled Keyword Item ─── */
function KeywordItem({ num, label, desc, id }) {
    const [triggerKey, setTriggerKey] = useState(0);
    const wrapRef = useRef(null);
    // Two scramble refs: big label (fast) + number tag (fastest)
    const labelRef = useScramble(label.toUpperCase(), triggerKey, 36);
    const numRef = useScramble(num, triggerKey, 28);

    // Fire once when item scrolls into view
    useEffect(() => {
        if (!wrapRef.current) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setTriggerKey((k) => k + 1);
                    observer.disconnect();
                }
            },
            { threshold: 0.4 }
        );
        observer.observe(wrapRef.current);
        return () => observer.disconnect();
    }, []);

    // Increment key on every hover → guaranteed re-fire
    const handleMouseEnter = () => setTriggerKey((k) => k + 1);

    return (
        <div
            className={styles.keywordItem}
            id={id}
            ref={wrapRef}
            onMouseEnter={handleMouseEnter}
        >
            <span className={styles.num} ref={numRef}>{num}</span>
            <div>
                <span className={styles.label} ref={labelRef}>{label.toUpperCase()}</span>
                <p className={styles.desc}>{desc}</p>
            </div>
        </div>
    );
}

/* ─── Scrambling Play Button ─── */
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$';
const PLAY_TARGET = '▶  PLAY VIDEO';

function ScramblePlayBtn({ hovered }) {
    const [display, setDisplay] = useState(PLAY_TARGET);
    const timerRef = useRef(null);

    useEffect(() => {
        if (hovered) {
            clearInterval(timerRef.current);
            setDisplay(PLAY_TARGET);
            return;
        }
        let frame = 0;
        timerRef.current = setInterval(() => {
            frame++;
            setDisplay(
                PLAY_TARGET.split('').map((ch, i) => {
                    if (ch === ' ' || ch === '▶') return ch;
                    if (frame > i * 2) return ch;
                    return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
                }).join('')
            );
            if (frame > PLAY_TARGET.length * 2 + 10) frame = 0;
        }, 60);
        return () => clearInterval(timerRef.current);
    }, [hovered]);

    return (
        <div className={`${styles.playBtn} ${hovered ? styles.playBtnHidden : ''}`}>
            <span className={styles.playBtnText}>{display}</span>
        </div>
    );
}

/* ─── Hover Video Panel ─── */
function HoverVideoPanel() {
    const [hovered, setHovered] = useState(false);
    const videoRef = useRef(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
        if (hovered) {
            video.currentTime = 0;
            video.play().catch(() => { });
        } else {
            video.pause();
            video.currentTime = 0;
        }
    }, [hovered]);

    return (
        <div
            className={`${styles.videoPanel} ${hovered ? styles.videoPanelHovered : ''}`}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            role="button"
            tabIndex={0}
            aria-label="Hover to play truck video"
        >
            {/* Dark idle state with button — shown when NOT hovered */}
            <div className={`${styles.idleState} ${hovered ? styles.idleHidden : ''}`}>
                {/* Decorative grid lines */}
                <div className={styles.gridLines} aria-hidden="true" />

                {/* Scramble button in the center */}
                <ScramblePlayBtn hovered={hovered} />

                {/* Corner label */}
                <span className={styles.cornerLabel}>Vektor Systems · AI Driver</span>
            </div>

            {/* Video — fades in on hover */}
            <video
                ref={videoRef}
                className={`${styles.hoverVideo} ${hovered ? styles.hoverVideoVisible : ''}`}
                src="/assets/hero-video.mp4"
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden="true"
            />
        </div>
    );
}

/* ─── Data ─── */
const KEYWORDS = [
    {
        id: 'kw-safe',
        num: '01',
        label: 'Safe',
        desc: 'Every decision is grounded in a margin-of-safety first philosophy, with redundancies at every layer of the stack.',
    },
    {
        id: 'kw-scalable',
        num: '02',
        label: 'Scalable',
        desc: 'A platform architecture built to grow — from a single route to a national freight network overnight.',
    },
    {
        id: 'kw-practical',
        num: '03',
        label: 'Practical',
        desc: 'We integrate into existing fleets, workflows, and carrier relationships — no rip-and-replace required.',
    },
];

/* ─── Main Component ─── */
export default function SplitSection() {
    return (
        <section className={styles.section} aria-label="Scale in the real world">
            {/* Left: hover-to-play video panel */}
            <div className={`${styles.imageCol} fade-in`}>
                <HoverVideoPanel />
            </div>

            {/* Right: headline + scramble keyword stack */}
            <div className={`${styles.contentCol} fade-in fade-in-delay-1`}>
                <p className="overline">Why Vektor</p>
                <h2 className={styles.headline}>
                    Unlocking scale<br />in the real world
                </h2>

                <div className={styles.keywordStack}>
                    {KEYWORDS.map((kw) => (
                        <KeywordItem key={kw.id} {...kw} />
                    ))}
                </div>
            </div>
        </section>
    );
}
