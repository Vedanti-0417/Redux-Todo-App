import { useDispatch, useSelector } from 'react-redux';
import { selectFilter, setFilter } from '../features/todo/todoSlice';

const FILTERS = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'Active' },
    { value: 'completed', label: 'Completed' },
];

export default function FilterTabs({ counts }) {
    const filter = useSelector(selectFilter);
    const dispatch = useDispatch();

    return (
        <div className="tabs" role="group" aria-label="Filter tasks">
            {FILTERS.map(({ value, label }) => (
                <button
                    key={value}
                    type="button"
                    className="tab"
                    aria-pressed={filter === value}
                    onClick={() => dispatch(setFilter(value))}
                >
                    {label}
                    <span className="tab__count">{counts[value]}</span>
                </button>
            ))}
        </div>
    );
}
