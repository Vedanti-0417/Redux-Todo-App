import { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { deleteTodo, toggleTodo } from '../features/todo/todoSlice';

const LABELS = { low: 'Low', medium: 'Medium', high: 'High' };

export default function TodoItem({ todo, index }) {
    const dispatch = useDispatch();
    const [leaving, setLeaving] = useState(false);
    const timer = useRef(null);

    useEffect(() => () => clearTimeout(timer.current), []);

    // Play the exit animation, then remove from the store.
    const remove = () => {
        setLeaving(true);
        timer.current = setTimeout(() => dispatch(deleteTodo(todo.id)), 300);
    };

    return (
        <li
            className={`item ${todo.isDone ? 'item--done' : ''} ${leaving ? 'item--leave' : ''}`}
            style={{ '--i': Math.min(index, 8) }}
        >
            <button
                type="button"
                className="check"
                role="checkbox"
                aria-checked={todo.isDone}
                aria-label={`Mark "${todo.task}" as ${todo.isDone ? 'not done' : 'done'}`}
                onClick={() => dispatch(toggleTodo(todo.id))}
            >
                <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                    <path d="M3.5 8.5l3 3 6-7" />
                </svg>
            </button>

            <span className="item__text">{todo.task}</span>
            {LABELS[todo.priority] && <span className={`pill pill--${todo.priority}`}>{LABELS[todo.priority]}</span>}

            <button type="button" className="icon-btn" aria-label={`Delete "${todo.task}"`} onClick={remove}>
                <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                    <path d="M4 6h12M8 6V4h4v2M6 6l.7 9.5a1 1 0 001 .9h4.6a1 1 0 001-.9L14 6M8.5 9v4M11.5 9v4" />
                </svg>
            </button>
        </li>
    );
}
