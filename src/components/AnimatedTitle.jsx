export default function AnimatedTitle({ text }) {
    return (
        <h1 className="title" aria-label={text}>
            {[...text].map((ch, i) => (
                <span key={i} aria-hidden="true" className="title__ch" style={{ '--i': i }}>
                    {ch === ' ' ? '\u00A0' : ch}
                </span>
            ))}
        </h1>
    );
}
