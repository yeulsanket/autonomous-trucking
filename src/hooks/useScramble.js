import { useEffect, useRef, useCallback } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*';

/**
 * useScramble
 * Attaches to an element ref. Runs the cipher animation every time `triggerKey` changes.
 * Use a counter (0, 1, 2...) as `triggerKey` for reliable re-triggering on hover.
 */
export function useScramble(targetText, triggerKey, speed = 38) {
    const elRef = useRef(null);
    const frameRef = useRef(null);

    const scramble = useCallback(() => {
        if (!elRef.current) return;
        let frame = 0;
        const totalFrames = targetText.length * 5;

        const tick = () => {
            if (!elRef.current) return;
            let output = '';
            for (let i = 0; i < targetText.length; i++) {
                const ch = targetText[i];
                if (ch === ' ') { output += ' '; continue; }
                const lockAt = i * 4;               // letter locks in at this frame
                if (frame >= lockAt + 6) {
                    output += ch;                     // locked
                } else {
                    output += CHARS[Math.floor(Math.random() * CHARS.length)];
                }
            }
            elRef.current.textContent = output;
            frame++;
            if (frame <= totalFrames) {
                frameRef.current = setTimeout(tick, speed);
            } else {
                elRef.current.textContent = targetText; // guarantee final value
            }
        };

        if (frameRef.current) clearTimeout(frameRef.current);
        tick();
    }, [targetText, speed]);

    useEffect(() => {
        if (triggerKey === 0) return; // 0 = not yet triggered
        scramble();
        return () => { if (frameRef.current) clearTimeout(frameRef.current); };
    }, [triggerKey, scramble]);

    return elRef;
}
