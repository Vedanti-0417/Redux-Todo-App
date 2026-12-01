import { useEffect, useRef } from 'react';

const SPARKLE = 'M0 -7L2 -2L7 0L2 2L0 7L-2 2L-7 0L-2 -2Z';
const OUTLINE = { stroke: 'var(--cat-shade)', strokeWidth: 1.4 };

export default function Cat({ mood, cheerKey, purring = false }) {
    const ref = useRef(null);

    // Pupils follow the pointer.
    useEffect(() => {
        const move = (e) => {
            const el = ref.current;
            if (!el) return;
            const r = el.getBoundingClientRect();
            const clamp = (v) => Math.max(-3.5, Math.min(3.5, v / 70));
            el.style.setProperty('--px', `${clamp(e.clientX - (r.left + r.width / 2))}px`);
            el.style.setProperty('--py', `${clamp(e.clientY - (r.top + r.height / 2)) * 0.7}px`);
        };
        window.addEventListener('pointermove', move);
        return () => window.removeEventListener('pointermove', move);
    }, []);

    return (
        <svg
            ref={ref}
            className={`cat cat--${mood} ${purring ? 'cat--purr' : ''}`}
            viewBox="0 0 120 120"
            width="116"
            height="116"
            role="img"
            aria-label="Mochi the Persian cat"
        >
            <g className="cat__float">
                <g key={cheerKey} className={cheerKey ? 'cat__cheer' : ''}>
                    {/* tail */}
                    <path className="cat__tail" d="M88 104C114 104 118 72 104 62" fill="none" stroke="var(--cat-shade)" strokeWidth="14" strokeLinecap="round" />
                    <path className="cat__tail" d="M88 104C114 104 118 72 104 62" fill="none" stroke="var(--cat-fur)" strokeWidth="11" strokeLinecap="round" />

                    {/* body + chest fluff */}
                    <ellipse cx="60" cy="93" rx="31" ry="24" fill="var(--cat-fur)" {...OUTLINE} />
                    <ellipse cx="60" cy="88" rx="22" ry="15" fill="var(--cat-fur)" />
                    <path d="M49 92q3 4 6 0M58 95q3 4 6 0M67 91q3 4 6 0" fill="none" stroke="var(--cat-shade)" strokeWidth="1.5" strokeLinecap="round" />

                    {/* front paws */}
                    <ellipse cx="47" cy="109" rx="10" ry="6.5" fill="var(--cat-fur)" {...OUTLINE} />
                    <ellipse cx="73" cy="109" rx="10" ry="6.5" fill="var(--cat-fur)" {...OUTLINE} />
                    <path d="M44 111v-4M50 111v-4M70 111v-4M76 111v-4" stroke="var(--cat-shade)" strokeWidth="1.2" strokeLinecap="round" />

                    {/* ears (behind head) */}
                    <g className="cat__ear cat__ear--l">
                        <path d="M28 46Q25 22 34 15Q45 19 51 32Z" fill="var(--cat-fur)" {...OUTLINE} />
                        <path d="M33 39Q31 27 35 22Q41 25 45 32Z" fill="var(--cat-ear)" />
                    </g>
                    <g className="cat__ear cat__ear--r">
                        <path d="M92 46Q95 22 86 15Q75 19 69 32Z" fill="var(--cat-fur)" {...OUTLINE} />
                        <path d="M87 39Q89 27 85 22Q79 25 75 32Z" fill="var(--cat-ear)" />
                    </g>

                    {/* round, fluffy Persian head */}
                    <ellipse cx="25" cy="67" rx="11" ry="10" fill="var(--cat-fur)" {...OUTLINE} />
                    <ellipse cx="95" cy="67" rx="11" ry="10" fill="var(--cat-fur)" {...OUTLINE} />
                    <ellipse cx="60" cy="58" rx="36" ry="29" fill="var(--cat-fur)" {...OUTLINE} />
                    <ellipse cx="60" cy="80" rx="24" ry="11" fill="var(--cat-fur)" />
                    <ellipse cx="29" cy="66" rx="9" ry="8" fill="var(--cat-fur)" />
                    <ellipse cx="91" cy="66" rx="9" ry="8" fill="var(--cat-fur)" />

                    {/* blush */}
                    <ellipse cx="34" cy="70" rx="7" ry="4" fill="var(--cat-ear)" opacity={mood === 'happy' ? 0.6 : 0.3} />
                    <ellipse cx="86" cy="70" rx="7" ry="4" fill="var(--cat-ear)" opacity={mood === 'happy' ? 0.6 : 0.3} />

                    {/* eyes */}
                    {mood === 'angry' ? (
                        <g>
                            {[45, 75].map((cx) => (
                                <g key={cx}>
                                    <circle cx={cx} cy="58" r="10" fill="var(--cat-eye)" stroke="#3a2a20" strokeWidth="1.2" />
                                    <ellipse cx={cx} cy="58" rx="2" ry="7.5" fill="#1b1b2b" />
                                </g>
                            ))}
                            <path d="M33 46L55 55.5V43H33Z" fill="var(--cat-fur)" />
                            <path d="M87 46L65 55.5V43H87Z" fill="var(--cat-fur)" />
                            <path d="M33 47L55 56M87 47L65 56" stroke="#3a2a20" strokeWidth="3.2" strokeLinecap="round" />
                        </g>
                    ) : mood === 'happy' ? (
                        <g fill="none" stroke="#3a2a20" strokeWidth="2.6" strokeLinecap="round">
                            <path d="M36 59Q45 49 54 59" />
                            <path d="M66 59Q75 49 84 59" />
                        </g>
                    ) : (
                        [45, 75].map((cx) => (
                            <g key={cx}>
                                <circle cx={cx} cy="57" r="10.5" fill="var(--cat-eye)" stroke="#3a2a20" strokeWidth="1.2" />
                                <g className="pupil">
                                    <ellipse cx={cx} cy="57.5" rx="4.6" ry="6.6" fill="#1b1b2b" />
                                    <circle cx={cx - 2.4} cy="54" r="2.1" fill="#fff" />
                                </g>
                                <ellipse className="lid" cx={cx} cy="57" rx="11.6" ry="11.6" fill="var(--cat-fur)" />
                            </g>
                        ))
                    )}

                    {/* short, flat Persian nose + mouth */}
                    <path d="M56 64Q60 61.5 64 64Q60 69 56 64Z" fill="var(--cat-nose)" />
                    <path
                        d={mood === 'angry' ? 'M60 68.5V70M52 77q4-5 8-2q4-3 8 2' : 'M60 68.5V71M60 71q-3.5 3.5-7 1M60 71q3.5 3.5 7 1'}
                        fill="none"
                        stroke="var(--cat-shade)"
                        strokeWidth={mood === 'angry' ? 2 : 1.5}
                        strokeLinecap="round"
                    />

                    {/* whiskers */}
                    <g stroke="var(--cat-shade)" strokeWidth="1" strokeLinecap="round" opacity=".8">
                        <path d="M38 69L18 65M38 72L19 74M39 75L22 83" />
                        <path d="M82 69L102 65M82 72L101 74M81 75L98 83" />
                    </g>
                </g>
            </g>

            {mood === 'sleepy' && (
                <g className="zzz" fill="var(--on-scene)">
                    <text x="88" y="30" className="z z1">z</text>
                    <text x="96" y="20" className="z z2">z</text>
                    <text x="104" y="10" className="z z3">z</text>
                </g>
            )}

            {mood === 'angry' && (
                <path
                    className="anger"
                    d="M104 10q6 0 6 6M116 10q-6 0-6 6M104 26q6 0 6-6M116 26q-6 0-6-6"
                    fill="none"
                    stroke="#ff4d5a"
                    strokeWidth="3"
                    strokeLinecap="round"
                />
            )}

            {mood === 'happy' && (
                <g fill="#ffd166">
                    <path className="sparkle s1" d={SPARKLE} transform="translate(12 30)" />
                    <path className="sparkle s2" d={SPARKLE} transform="translate(108 38)" />
                    <path className="sparkle s3" d={SPARKLE} transform="translate(98 10)" />
                </g>
            )}
        </svg>
    );
}
