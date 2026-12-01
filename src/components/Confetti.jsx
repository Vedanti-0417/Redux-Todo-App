const COLORS = ['#ffd166', '#ef476f', '#06d6a0', '#4cc9f0', '#b794f6', '#ff9f68'];

// Generated once (seeded) so rendering stays pure.
let seed = 42;
const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
};

const PIECES = Array.from({ length: 56 }, (_, i) => ({
    left: rand() * 100,
    delay: rand() * 0.5,
    time: 2.2 + rand() * 1.8,
    sway: (rand() - 0.5) * 160,
    rot: 360 + rand() * 720,
    color: COLORS[i % COLORS.length],
}));

export default function Confetti() {
    return (
        <div className="confetti" aria-hidden="true">
            {PIECES.map((p, i) => (
                <i
                    key={i}
                    style={{
                        left: `${p.left}%`,
                        background: p.color,
                        '--d': `${p.delay}s`,
                        '--t': `${p.time}s`,
                        '--sx': `${p.sway}px`,
                        '--r': `${p.rot}deg`,
                    }}
                />
            ))}
        </div>
    );
}
