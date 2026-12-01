import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import AddForm from './AddForm';
import AnimatedTitle from './AnimatedTitle';
import Cat from './Cat';
import Confetti from './Confetti';
import FilterTabs from './FilterTabs';
import Hearts from './Hearts';
import Progress from './Progress';
import TodoItem from './TodoItem';
import { playCat, setSoundEnabled } from '../audio/catSounds';
import { selectTheme } from '../features/theme/themeSlice';
import { clearCompleted, selectFilter, selectTodos } from '../features/todo/todoSlice';

const EMPTY_COPY = {
    all: ['No tasks yet', 'Add your first task above to get started.'],
    active: ['Nothing left to do', 'Every task is complete.'],
    completed: ['No completed tasks', 'Tick a task off and it will show up here.'],
};

const MOTIVATE = [
    'Nice paw-work! Keep going.',
    'One down. You are on fire!',
    'Meow-velous! What is next?',
    'Look at you being productive.',
];
const PURR_LINES = [
    'Purrrr... right behind the ears, please.',
    'Mrrrow! Okay, five more minutes of this.',
    'Purr purr. Back to work now?',
    'You are my favourite human.',
];
const ANGRY_POKE = ['Hssss! Do not poke the fluff.', 'Rrrow! Personal space, please.'];
const ANGRY_DELETE = ['Grr... you gave up on that one?', 'Hmph. I wanted to see that one finished.'];

const today = new Intl.DateTimeFormat(undefined, { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());

function greeting() {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 18) return 'Good afternoon';
    return 'Good evening';
}

function catMessage(mood, active) {
    if (mood === 'sleepy') return 'Zzz... add a task and I will wake up.';
    if (mood === 'happy') return 'All done! Purr-fect. Time for a nap.';
    if (active === 1) return 'Just one more to go. Almost there!';
    return `${active} tasks left. I am watching, so no pressure.`;
}

export default function Todo() {
    const todos = useSelector(selectTodos);
    const filter = useSelector(selectFilter);
    const { sound } = useSelector(selectTheme);
    const dispatch = useDispatch();

    useEffect(() => setSoundEnabled(sound), [sound]);

    const counts = useMemo(() => {
        const done = todos.filter((t) => t.isDone).length;
        return { all: todos.length, active: todos.length - done, completed: done };
    }, [todos]);

    const visible = useMemo(() => {
        if (filter === 'active') return todos.filter((t) => !t.isDone);
        if (filter === 'completed') return todos.filter((t) => t.isDone);
        return todos;
    }, [todos, filter]);

    const baseMood = counts.all === 0 ? 'sleepy' : counts.active === 0 ? 'happy' : 'idle';

    // A temporary reaction from the cat: 'angry', 'purr' or a 'toast' (motivation).
    const [override, setOverride] = useState(null);
    const overrideTimer = useRef(null);
    const lineCount = useRef(0);
    const react = useCallback((kind, lines, ms = 2800) => {
        setOverride({ kind, text: lines[lineCount.current++ % lines.length] });
        clearTimeout(overrideTimer.current);
        overrideTimer.current = setTimeout(() => setOverride(null), ms);
    }, []);
    useEffect(() => () => clearTimeout(overrideTimer.current), []);

    // Sounds and reactions follow what changed in the task list.
    const prev = useRef(counts);
    const [cheerKey, setCheerKey] = useState(0);
    const [confettiKey, setConfettiKey] = useState(0);
    useEffect(() => {
        const p = prev.current;
        const added = counts.all > p.all;
        const ticked = counts.completed > p.completed;
        const removedUnfinished = counts.all < p.all && counts.active < p.active;

        if (added || ticked) setCheerKey((k) => k + 1);

        if (ticked && counts.active === 0 && p.active > 0) {
            setConfettiKey((k) => k + 1);
            playCat('victory');
        } else if (ticked) {
            playCat('chirp');
            react('toast', MOTIVATE, 2600);
        } else if (added) {
            playCat('mew');
        } else if (removedUnfinished) {
            playCat('angry');
            react('angry', ANGRY_DELETE);
        }
        prev.current = counts;
    }, [counts, react]);

    // Click the cat: purr and hearts. Poke it too fast and it gets angry.
    const [petKey, setPetKey] = useState(0);
    const pokes = useRef([]);
    const pet = () => {
        const now = Date.now();
        pokes.current = [...pokes.current.filter((t) => now - t < 2000), now];

        if (pokes.current.length >= 5) {
            pokes.current = [];
            playCat('angry');
            react('angry', ANGRY_POKE);
            return;
        }
        if (override?.kind !== 'purr') playCat('mew');
        playCat('purr');
        setPetKey((k) => k + 1);
        react('purr', PURR_LINES);
    };

    const mood = override?.kind === 'angry' ? 'angry' : override?.kind === 'purr' ? 'happy' : baseMood;
    const message = override?.text ?? catMessage(baseMood, counts.active);
    const [emptyTitle, emptyHint] = EMPTY_COPY[filter];

    return (
        <>
            {confettiKey > 0 && <Confetti key={confettiKey} />}

            <header className="header">
                <div>
                    <p className="greet">{greeting()}. It is {today}.</p>
                    <AnimatedTitle text="My tasks" />
                    <p className="summary">
                        {counts.all === 0 ? 'Nothing planned yet' : `${counts.completed} of ${counts.all} completed`}
                    </p>
                </div>
                <Progress done={counts.completed} total={counts.all} />
            </header>

            <div className="perch">
                <div className="cat-wrap">
                    <button type="button" className="cat-btn" onClick={pet} aria-label="Pet Mochi the cat">
                        <Cat mood={mood} cheerKey={cheerKey} purring={override?.kind === 'purr'} />
                    </button>
                    {petKey > 0 && <Hearts key={petKey} />}
                </div>
                <p className="bubble" key={message} aria-live="polite">
                    {message}
                </p>
            </div>

            <section className="card" aria-label="Task list">
                <AddForm />
                <FilterTabs counts={counts} />

                {visible.length === 0 ? (
                    <div className="empty">
                        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
                            <rect x="9" y="7" width="30" height="34" rx="6" />
                            <path d="M17 18h14M17 25h14M17 32h8" />
                        </svg>
                        <p className="empty__title">{emptyTitle}</p>
                        <p className="empty__hint">{emptyHint}</p>
                    </div>
                ) : (
                    <ul className="list">
                        {visible.map((todo, i) => (
                            <TodoItem key={todo.id} todo={todo} index={i} />
                        ))}
                    </ul>
                )}

                <footer className="card__footer">
                    <span>{counts.active} {counts.active === 1 ? 'task' : 'tasks'} left</span>
                    <button
                        type="button"
                        className="btn btn--ghost"
                        onClick={() => dispatch(clearCompleted())}
                        disabled={counts.completed === 0}
                    >
                        Clear completed
                    </button>
                </footer>
            </section>
        </>
    );
}
