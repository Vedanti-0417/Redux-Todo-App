import './scene.css';

// Small seeded generator so scenes look the same on every load.
const rng = (seed) => {
    let s = seed;
    return () => {
        s = (s * 16807) % 2147483647;
        return s / 2147483647;
    };
};

const pines = (seed, count, base, minH, maxH) => {
    const r = rng(seed);
    const step = 1440 / count;
    let d = '';
    for (let i = 0; i <= count; i++) {
        const x = i * step + (r() - 0.5) * step * 0.7;
        const h = minH + r() * (maxH - minH);
        const w = h * 0.3;
        for (let t = 0; t < 3; t++) {
            const yb = base - t * h * 0.27;
            const half = w * (1 - t * 0.26);
            d += `M${x - half} ${yb}L${x} ${yb - h * 0.42}L${x + half} ${yb}Z`;
        }
    }
    return `${d}M0 ${base - 4}H1440V900H0Z`;
};

const dots = (n, seed, w, h, y0 = 0) => {
    const r = rng(seed);
    return Array.from({ length: n }, () => ({
        x: r() * w,
        y: y0 + r() * h,
        s: 0.6 + r() * 1.8,
        d: r() * 6,
        t: 2 + r() * 4,
        dx: (r() - 0.5) * 120,
        dy: -20 - r() * 90,
    }));
};

const wave = (y, a) =>
    `M0 ${y}Q180 ${y - a} 360 ${y}T720 ${y}T1080 ${y}T1440 ${y}T1800 ${y}T2160 ${y}T2520 ${y}T2880 ${y}V900H0Z`;

const FIREFLIES = dots(26, 5, 1440, 420, 400);
const STARS = dots(110, 9, 1440, 620);
const GLINTS = dots(16, 3, 1440, 320, 560);
const SVG = { viewBox: '0 0 1440 900', preserveAspectRatio: 'xMidYMax slice' };

function Cloud({ y, dur, delay, scale = 1, fill = '#ffd9c2' }) {
    return (
        <g transform={`translate(0 ${y}) scale(${scale})`}>
            <g className="cloud" style={{ animationDuration: `${dur}s`, animationDelay: `${delay}s` }} fill={fill} opacity=".55">
                <ellipse cx="0" cy="0" rx="90" ry="22" />
                <ellipse cx="-40" cy="-14" rx="50" ry="22" />
                <ellipse cx="30" cy="-20" rx="56" ry="26" />
            </g>
        </g>
    );
}

function Forest() {
    return (
        <svg {...SVG}>
            <defs>
                <linearGradient id="f-sky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#0a2622" />
                    <stop offset=".55" stopColor="#1d6b50" />
                    <stop offset="1" stopColor="#9fd9b3" />
                </linearGradient>
                <radialGradient id="f-glow">
                    <stop offset="0" stopColor="#fff6c8" stopOpacity=".9" />
                    <stop offset="1" stopColor="#fff6c8" stopOpacity="0" />
                </radialGradient>
                <filter id="f-blur" x="-30%" y="-200%" width="160%" height="500%"><feGaussianBlur stdDeviation="26" /></filter>
            </defs>
            <rect width="1440" height="900" fill="url(#f-sky)" />
            <circle className="pulse" cx="1030" cy="300" r="280" fill="url(#f-glow)" />
            <g className="rays" fill="#fff6c8">
                <polygon points="1030,300 640,900 860,900" opacity=".1" />
                <polygon points="1030,300 900,900 1060,900" opacity=".12" />
                <polygon points="1030,300 1120,900 1300,900" opacity=".09" />
            </g>
            <path d="M0 640L140 560L260 610L420 500L560 590L700 520L860 600L1010 480L1160 580L1300 520L1440 590V900H0Z" fill="#1b5c47" opacity=".55" />
            <path d={pines(3, 16, 650, 200, 300)} fill="#17503f" opacity=".85" />
            <g filter="url(#f-blur)" fill="#e6fff1" opacity=".38">
                <ellipse className="drift drift--a" cx="500" cy="640" rx="420" ry="40" />
                <ellipse className="drift drift--b" cx="1000" cy="700" rx="380" ry="34" />
            </g>
            <path d={pines(7, 12, 770, 300, 430)} fill="#0f3b30" />
            {FIREFLIES.map((f, i) => (
                <circle
                    key={i}
                    className="firefly"
                    cx={f.x}
                    cy={f.y}
                    r={f.s + 1.2}
                    fill="#fff3a0"
                    style={{ '--dx': `${f.dx}px`, '--dy': `${f.dy}px`, animationDelay: `${f.d}s`, animationDuration: `${6 + f.t * 2}s` }}
                />
            ))}
            <path d={pines(11, 9, 900, 430, 580)} fill="#071f1a" />
            <rect y="780" width="1440" height="120" fill="#071f1a" />
        </svg>
    );
}

function Sunrise() {
    return (
        <svg {...SVG}>
            <defs>
                <linearGradient id="s-sky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#2b1b5a" />
                    <stop offset=".45" stopColor="#c2457a" />
                    <stop offset=".75" stopColor="#ff8f5a" />
                    <stop offset="1" stopColor="#ffd27a" />
                </linearGradient>
                <radialGradient id="s-glow">
                    <stop offset="0" stopColor="#fff0b8" stopOpacity=".95" />
                    <stop offset="1" stopColor="#ffb86b" stopOpacity="0" />
                </radialGradient>
            </defs>
            <rect width="1440" height="900" fill="url(#s-sky)" />
            <g className="sun">
                <circle cx="1090" cy="610" r="340" fill="url(#s-glow)" />
                <circle cx="1090" cy="610" r="104" fill="#ffeaa6" />
            </g>
            <Cloud y={190} dur={110} delay={-30} scale={1.3} />
            <Cloud y={300} dur={85} delay={-60} />
            <Cloud y={140} dur={130} delay={-90} scale={0.8} fill="#ffc2a8" />
            {[
                [-6, 26, 250],
                [-18, 32, 330],
            ].map(([delay, dur, y], i) => (
                <g key={i} transform={`translate(0 ${y})`}>
                    <g className="bird" style={{ animationDuration: `${dur}s`, animationDelay: `${delay}s` }}>
                        <path className="bird__w" d="M0 0q9-9 18 0q9-9 18 0" fill="none" stroke="#2a1640" strokeWidth="2.5" strokeLinecap="round" />
                    </g>
                </g>
            ))}
            <path d="M0 640L140 560L260 610L420 500L560 590L700 520L860 600L1010 480L1160 580L1300 520L1440 590V900H0Z" fill="#7a3a7e" />
            <path d="M0 720L180 620L320 690L520 580L700 690L880 610L1080 700L1260 620L1440 700V900H0Z" fill="#4a2468" />
            <path d="M0 800L220 720L420 790L640 710L860 800L1100 730L1300 790L1440 760V900H0Z" fill="#26144a" />
        </svg>
    );
}

function Ocean() {
    return (
        <svg {...SVG}>
            <defs>
                <linearGradient id="o-sky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#0a2a4a" />
                    <stop offset=".5" stopColor="#2a7fb0" />
                    <stop offset="1" stopColor="#b8ecf2" />
                </linearGradient>
                <linearGradient id="o-sea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#4fb4cf" />
                    <stop offset="1" stopColor="#0c3b66" />
                </linearGradient>
                <radialGradient id="o-glow">
                    <stop offset="0" stopColor="#fffbe0" stopOpacity=".9" />
                    <stop offset="1" stopColor="#fffbe0" stopOpacity="0" />
                </radialGradient>
            </defs>
            <rect width="1440" height="900" fill="url(#o-sky)" />
            <circle className="pulse" cx="1100" cy="480" r="260" fill="url(#o-glow)" />
            <circle cx="1100" cy="500" r="64" fill="#fffbe0" />
            <Cloud y={170} dur={120} delay={-40} scale={1.2} fill="#ffffff" />
            <Cloud y={280} dur={95} delay={-70} fill="#ffffff" />
            <rect y="520" width="1440" height="380" fill="url(#o-sea)" />
            {GLINTS.map((g, i) => (
                <ellipse key={i} className="twinkle" cx={g.x} cy={g.y} rx={10 + g.s * 8} ry="1.6" fill="#fff" style={{ animationDelay: `${g.d}s`, animationDuration: `${g.t}s` }} />
            ))}
            <g transform="translate(190 548)">
                <g className="boat-drift">
                    <g className="boat">
                        <path d="M-50 0H50L32 24H-32Z" fill="#3b2a20" />
                        <path d="M-2 -4V-96" stroke="#3b2a20" strokeWidth="3" />
                        <path d="M2 -8V-92L44 -8Z" fill="#fff" />
                        <path d="M-6 -8V-74L-42 -8Z" fill="#f1e6d6" />
                    </g>
                </g>
            </g>
            {[
                [590, 14, '#3ba0c4', 0.55, 16],
                [650, 11, '#2788b3', 0.7, 22],
                [725, 9, '#1a6b9c', 0.85, 28],
                [810, 7, '#0f4f80', 1, 34],
            ].map(([y, dur, fill, op, a], i) => (
                <path key={i} className="wave" d={wave(y, a)} fill={fill} opacity={op} style={{ animationDuration: `${dur}s` }} />
            ))}
        </svg>
    );
}

function Midnight() {
    return (
        <svg {...SVG}>
            <defs>
                <linearGradient id="m-sky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#04051a" />
                    <stop offset=".6" stopColor="#141b55" />
                    <stop offset="1" stopColor="#4a2f85" />
                </linearGradient>
                <radialGradient id="m-glow">
                    <stop offset="0" stopColor="#dfe4ff" stopOpacity=".55" />
                    <stop offset="1" stopColor="#dfe4ff" stopOpacity="0" />
                </radialGradient>
                <filter id="m-blur" x="-50%" y="-150%" width="200%" height="400%"><feGaussianBlur stdDeviation="40" /></filter>
            </defs>
            <rect width="1440" height="900" fill="url(#m-sky)" />
            <g filter="url(#m-blur)">
                <ellipse className="aurora aurora--a" cx="420" cy="260" rx="380" ry="70" fill="#3ee0a8" opacity=".35" />
                <ellipse className="aurora aurora--b" cx="760" cy="330" rx="340" ry="60" fill="#8b6bff" opacity=".35" />
            </g>
            {STARS.map((s, i) => (
                <circle key={i} className="twinkle" cx={s.x} cy={s.y} r={s.s * 0.8} fill="#fff" style={{ animationDelay: `${s.d}s`, animationDuration: `${s.t}s` }} />
            ))}
            <g transform="translate(1150 190)">
                <circle className="pulse" r="170" fill="url(#m-glow)" />
                <circle r="64" fill="#eef0ff" />
                <circle cx="-18" cy="-12" r="11" fill="#d3d7f5" />
                <circle cx="20" cy="18" r="8" fill="#d3d7f5" />
                <circle cx="14" cy="-26" r="5" fill="#d3d7f5" />
            </g>
            <g transform="translate(900 80)">
                <g className="shoot">
                    <path d="M0 0L90 -45" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity=".9" />
                </g>
            </g>
            <path d="M0 760Q360 660 720 740T1440 720V900H0Z" fill="#0d1040" />
            <path d={pines(5, 15, 860, 120, 230)} fill="#070825" />
            <path d="M0 850Q300 800 640 840T1440 820V900H0Z" fill="#04051a" />
        </svg>
    );
}

export default function Scene({ name, image }) {
    let content;
    if (name === 'custom' && image) {
        content = (
            <>
                <div className="scene__photo" style={{ backgroundImage: `url(${image})` }} />
                <div className="scene__shade" />
            </>
        );
    } else if (name === 'sunrise') content = <Sunrise />;
    else if (name === 'ocean') content = <Ocean />;
    else if (name === 'midnight') content = <Midnight />;
    else content = <Forest />;

    return (
        <div className="scene" key={name} aria-hidden="true">
            {content}
        </div>
    );
}
