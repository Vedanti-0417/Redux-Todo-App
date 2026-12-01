const HEARTS = [
    { x: 8, d: 0, s: 18, t: 1.9, c: '#ff6b8b' },
    { x: 30, d: 0.25, s: 14, t: 2.2, c: '#ff9ab0' },
    { x: 52, d: 0.1, s: 20, t: 2.0, c: '#ff4d73' },
    { x: 72, d: 0.4, s: 15, t: 2.3, c: '#ffb3c4' },
    { x: 90, d: 0.15, s: 17, t: 2.1, c: '#ff6b8b' },
    { x: 40, d: 0.6, s: 13, t: 2.4, c: '#ff8aa5' },
];

export default function Hearts() {
    return (
        <div className="hearts" aria-hidden="true">
            {HEARTS.map((h, i) => (
                <svg
                    key={i}
                    viewBox="0 0 24 24"
                    width={h.s}
                    height={h.s}
                    style={{ left: `${h.x}%`, '--d': `${h.d}s`, '--t': `${h.t}s` }}
                >
                    <path fill={h.c} d="M12 21s-7-4.6-9.5-9C.7 8 3 4.5 6.5 4.5c2 0 3.5 1 5.5 3 2-2 3.5-3 5.5-3C21 4.5 23.3 8 21.5 12 19 16.4 12 21 12 21z" />
                </svg>
            ))}
        </div>
    );
}
