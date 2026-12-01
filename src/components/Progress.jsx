const RADIUS = 30;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function Progress({ done, total }) {
    const percent = total === 0 ? 0 : Math.round((done / total) * 100);
    const offset = CIRCUMFERENCE * (1 - percent / 100);

    return (
        <div
            className="progress"
            role="img"
            aria-label={`${percent}% complete, ${done} of ${total} tasks done`}
        >
            <svg viewBox="0 0 72 72" width="84" height="84" aria-hidden="true">
                <circle className="progress__track" cx="36" cy="36" r={RADIUS} />
                <circle
                    className="progress__bar"
                    cx="36"
                    cy="36"
                    r={RADIUS}
                    strokeDasharray={CIRCUMFERENCE}
                    strokeDashoffset={offset}
                />
            </svg>
            <span className="progress__value">{percent}%</span>
        </div>
    );
}
