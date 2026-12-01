import { useEffect, useRef } from 'react';

const SPARKLE = 'M0 -7L2 -2L7 0L2 2L0 7L-2 2L-7 0L-2 -2Z';

export default function Owl({ mood, cheerKey }) {
    const ref = useRef(null);

    // Pupils follow the pointer.
    useEffect(() => {
        const move = (e) => {
            const el = ref.current;
            if (!el) return;
            const r = el.getBoundingClientRect();
            const clamp = (v) => Math.max(-4, Math.min(4, v / 60));
            el.style.setProperty('--px', `${clamp(e.clientX - (r.left + r.width / 2))}px`);
            el.style.setProperty('--py', `${clamp(e.clientY - (r.top + r.height / 2))}px`);
        };
        window.addEventListener('pointermove', move);
        return () => window.removeEventListener('pointermove', move);
    }, []);

    return (
        <svg
            ref={ref}
            className={`owl owl--${mood}`}
            viewBox="0 0 120 120"
            width="112"
            height="112"
            role="img"
            aria-label="Pip the owl"
        >
            <g className="owl__float">
                <g key={cheerKey} className={cheerKey ? 'owl__cheer' : ''}>
                    <ellipse cx="48" cy="106" rx="8" ry="4" fill="var(--owl-beak)" />
                    <ellipse cx="72" cy="106" rx="8" ry="4" fill="var(--owl-beak)" />
                    <path d="M33 38L38 20L54 33Z" fill="var(--owl-body)" />
                    <path d="M87 38L82 20L66 33Z" fill="var(--owl-body)" />
                    <ellipse cx="60" cy="70" rx="35" ry="36" fill="var(--owl-body)" />
                    <ellipse cx="60" cy="84" rx="22" ry="22" fill="var(--owl-belly)" />
                    <path
                        d="M46 82q4 5 8 0M58 82q4 5 8 0M52 92q4 5 8 0M64 92q4 5 8 0"
                        fill="none"
                        stroke="var(--owl-chev)"
                        strokeWidth="2"
                        strokeLinecap="round"
                    />
                    <path className="wing wing--l" d="M30 62C14 66 12 92 28 101C37 93 39 77 35 62Z" fill="var(--owl-wing)" />
                    <path className="wing wing--r" d="M90 62C106 66 108 92 92 101C83 93 81 77 85 62Z" fill="var(--owl-wing)" />

                    {[45, 75].map((cx) => (
                        <g key={cx}>
                            <circle cx={cx} cy="58" r="15" fill="#fff" stroke="var(--owl-ring)" strokeWidth="2.5" />
                            <g className="pupil">
                                <circle cx={cx} cy="59" r="7" fill="#1b1b2b" />
                                <circle cx={cx - 2.5} cy="56" r="2.3" fill="#fff" />
                            </g>
                            <ellipse className="lid" cx={cx} cy="58" rx="16.5" ry="16.5" fill="var(--owl-body)" />
                        </g>
                    ))}

                    <path d="M55 68H65L60 79Z" fill="var(--owl-beak)" />
                </g>
            </g>

            {mood === 'sleepy' && (
                <g className="zzz" fill="var(--on-scene)">
                    <text x="88" y="30" className="z z1">z</text>
                    <text x="96" y="20" className="z z2">z</text>
                    <text x="104" y="10" className="z z3">z</text>
                </g>
            )}

            {mood === 'happy' && (
                <g fill="#ffd166">
                    <path className="sparkle s1" d={SPARKLE} transform="translate(14 30)" />
                    <path className="sparkle s2" d={SPARKLE} transform="translate(106 40)" />
                    <path className="sparkle s3" d={SPARKLE} transform="translate(100 12)" />
                </g>
            )}
        </svg>
    );
}
