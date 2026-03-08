import { useEffect, useRef, useState } from 'react';
import styles from './HeroSection.module.css';

const THUMB = 0.18;  // thumbnail is 18% of screen size
const PAD = 28;    // px from edges when anchored to corner

export default function HeroSection({ loading }) {
    const outerRef = useRef(null);
    const media1Ref = useRef(null); // full → small corner thumbnail
    const overlay1Ref = useRef(null);
    const media2Ref = useRef(null); // small center card → full screen
    const overlay2Ref = useRef(null);
    const contentRef = useRef(null);
    const sublineRef = useRef(null);
    const rafRef = useRef(null);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
            rafRef.current = requestAnimationFrame(() => {
                if (!outerRef.current) return;

                const { top } = outerRef.current.getBoundingClientRect();
                const vh = window.innerHeight;
                const vw = window.innerWidth;

                const raw = Math.max(0, Math.min(1, -top / vh));
                const ease = 1 - Math.pow(1 - raw, 3); // ease-out cubic

                /* ── VIDEO 1: full-bleed → tiny corner thumbnail (bottom-left) ──
                 *
                 *  The element is inset:0, so its visual center is at (vw/2, vh/2).
                 *  When scaled to THUMB, it appears THUMB*vw wide, THUMB*vh tall.
                 *  To anchor it to the bottom-left corner:
                 *    tx = -(vw * (1-THUMB) / 2 - PAD)   ← move left
                 *    ty =  (vh * (1-THUMB) / 2 - PAD)   ← move down
                */
                const targetTx = -(vw * (1 - THUMB) / 2 - PAD);
                const targetTy = (vh * (1 - THUMB) / 2 - PAD);

                const v1Scale = 1 - (1 - THUMB) * ease;
                const v1Tx = targetTx * ease;
                const v1Ty = targetTy * ease;
                const v1R = 16 * ease;

                if (media1Ref.current) {
                    media1Ref.current.style.transform = `translate(${v1Tx}px, ${v1Ty}px) scale(${v1Scale})`;
                    media1Ref.current.style.borderRadius = `${v1R}px`;
                    media1Ref.current.style.boxShadow = ease > 0.1
                        ? `0 ${20 * ease}px ${50 * ease}px rgba(0,0,0,${0.5 * ease})`
                        : 'none';
                    // Thumbnail stays on top so user can see it
                    media1Ref.current.style.zIndex = '5';
                }
                if (overlay1Ref.current) {
                    // Gradient fades out as video exposed in thumbnail
                    overlay1Ref.current.style.opacity = String(Math.max(0, 1 - ease * 2.5));
                }

                /* ── VIDEO 2: small centered card → full-bleed ──
                 *
                 *  Starts at THUMB scale (same size as V1's thumbnail),
                 *  grows to scale(1) covering entire viewport.
                 *  Border-radius collapses as it fills the screen.
                */
                const v2Scale = THUMB + (1 - THUMB) * ease;
                const v2R = 16 * (1 - ease);
                const v2Op = Math.min(1, ease * 1.8);

                if (media2Ref.current) {
                    media2Ref.current.style.transform = `scale(${v2Scale})`;
                    media2Ref.current.style.borderRadius = `${v2R}px`;
                    media2Ref.current.style.opacity = String(v2Op);
                    media2Ref.current.style.zIndex = '3';
                }
                if (overlay2Ref.current) {
                    // Gradient builds in as V2 fills screen
                    overlay2Ref.current.style.opacity = String(Math.min(0.9, ease));
                }

                /* ── TEXT: fades out quickly ── */
                const textOp = Math.max(0, 1 - ease * 5);
                if (contentRef.current) contentRef.current.style.opacity = String(textOp);
                if (sublineRef.current) sublineRef.current.style.opacity = String(textOp);
            });
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        return () => {
            window.removeEventListener('scroll', onScroll);
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, []);

    return (
        <div className={styles.heroOuter} ref={outerRef}>
            <section className={styles.hero} id="hero" aria-label="Hero">

                {/* V2 — grows from center card to full screen */}
                <div className={styles.media2} ref={media2Ref}>
                    <video
                        className={styles.video}
                        src="/assets/second-video.mp4"
                        autoPlay muted loop playsInline preload="auto"
                        aria-hidden="true"
                    />
                    <div className={styles.overlay} ref={overlay2Ref}
                        style={{ opacity: 0 }} aria-hidden="true" />
                </div>

                {/* V1 — shrinks from full screen to corner thumbnail */}
                <div className={styles.media1} ref={media1Ref}>
                    <video
                        className={styles.video}
                        src="/assets/hero-video.mp4"
                        autoPlay muted loop playsInline preload="auto"
                        poster="/assets/hero.png"
                        aria-hidden="true"
                    />
                    <div className={styles.overlay} ref={overlay1Ref} aria-hidden="true" />
                </div>

                {/* Headline */}
                <div className={styles.content} ref={contentRef}>
                    <h1 className={`${styles.headline} reveal-text ${!loading ? 'visible' : ''}`}>
                        <span>Built to think.</span>
                        <span style={{ transitionDelay: '0.1s' }}>Born to haul.</span>
                    </h1>
                </div>

                {/* Subline */}
                <div className={`${styles.subline} ${!loading ? styles.sublineVisible : ''}`} ref={sublineRef}>
                    <p className={styles.sub}>
                        Autonomous freight intelligence,<br />operating at highway scale.
                    </p>
                    <a href="#technology" className={styles.ctaBtn} id="heroDiscoverBtn">
                        Discover the technology
                        <span className={styles.arrow} aria-hidden="true">↓</span>
                    </a>
                </div>

                <div className={styles.scrollIndicator} aria-hidden="true">
                    <div className={styles.scrollLine} />
                </div>
            </section>
        </div>
    );
}
