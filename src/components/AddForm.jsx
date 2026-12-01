import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from '../features/todo/todoSlice';

const PRIORITIES = [
    { id: 'low', label: 'Low' },
    { id: 'medium', label: 'Medium' },
    { id: 'high', label: 'High' },
];

export default function AddForm() {
    const [task, setTask] = useState('');
    const [priority, setPriority] = useState('medium');
    const dispatch = useDispatch();

    const submitHandler = (evt) => {
        evt.preventDefault();
        if (!task.trim()) return;
        dispatch(addTodo(task, priority));
        setTask('');
    };

    return (
        <form className="add-form" onSubmit={submitHandler}>
            <label htmlFor="new-task" className="visually-hidden">
                New task
            </label>
            <input
                id="new-task"
                className="add-form__input"
                type="text"
                value={task}
                onChange={(e) => setTask(e.target.value)}
                placeholder="Add a task, e.g. Send the invoice"
                autoComplete="off"
            />
            <button className="btn btn--primary" type="submit" disabled={!task.trim()}>
                Add task
            </button>

            <div className="priority" role="radiogroup" aria-label="Priority">
                <span>Priority</span>
                {PRIORITIES.map((p) => (
                    <button
                        key={p.id}
                        type="button"
                        role="radio"
                        aria-checked={priority === p.id}
                        className={`chip chip--${p.id}`}
                        onClick={() => setPriority(p.id)}
                    >
                        {p.label}
                    </button>
                ))}
            </div>
        </form>
    );
}
