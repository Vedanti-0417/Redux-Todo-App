import { configureStore } from '@reduxjs/toolkit';
import todoReducer from '../features/todo/todoSlice';
import themeReducer from '../features/theme/themeSlice';
import { CAT_IDS, THEME_IDS } from '../features/theme/themes';

const KEY = 'redux-todo:v2';
const OLD_KEY = 'redux-todo:v1';

// Restore saved tasks + theme. Anything missing falls back to slice defaults.
function loadState() {
    try {
        const raw = localStorage.getItem(KEY);
        if (raw) {
            const saved = JSON.parse(raw);
            const out = {};
            if (Array.isArray(saved.todos)) out.todo = { todos: saved.todos, filter: 'all' };
            if (saved.theme && THEME_IDS.includes(saved.theme.name)) {
                const image = saved.theme.image || null;
                const cat = CAT_IDS.includes(saved.theme.cat) ? saved.theme.cat : 'snow';
                const sound = typeof saved.theme.sound === 'boolean' ? saved.theme.sound : true;
                out.theme = { name: !image && saved.theme.name === 'custom' ? 'forest' : saved.theme.name, image, cat, sound };
            }
            return Object.keys(out).length ? out : undefined;
        }
        const old = JSON.parse(localStorage.getItem(OLD_KEY) || 'null');
        if (Array.isArray(old)) return { todo: { todos: old, filter: 'all' } };
    } catch {
        /* ignore corrupted storage */
    }
    return undefined;
}

export const store = configureStore({
    reducer: { todo: todoReducer, theme: themeReducer },
    preloadedState: loadState(),
});

let last = { todos: store.getState().todo.todos, theme: store.getState().theme };

store.subscribe(() => {
    const { todo, theme } = store.getState();
    if (todo.todos === last.todos && theme === last.theme) return;
    last = { todos: todo.todos, theme };
    try {
        localStorage.setItem(KEY, JSON.stringify(last));
    } catch {
        // Photo too big for storage? Keep tasks, drop the photo.
        try {
            localStorage.setItem(KEY, JSON.stringify({ ...last, theme: { name: 'forest', image: null, cat: last.theme.cat, sound: last.theme.sound } }));
        } catch {
            /* storage unavailable */
        }
    }
});
