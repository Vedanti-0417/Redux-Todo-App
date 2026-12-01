import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
    todos: [
        { id: nanoid(), task: 'Plan the week and pick three priorities', priority: 'high', isDone: true },
        { id: nanoid(), task: 'Review the open pull requests', priority: 'medium', isDone: false },
        { id: nanoid(), task: 'Book a dentist appointment', priority: 'low', isDone: false },
    ],
    filter: 'all', // 'all' | 'active' | 'completed'
};

export const todoSlice = createSlice({
    name: 'todos',
    initialState,
    reducers: {
        addTodo: {
            reducer: (state, action) => {
                if (!action.payload.task) return;
                state.todos.unshift(action.payload);
            },
            prepare: (task, priority = 'medium') => ({
                payload: { id: nanoid(), task: task.trim(), priority, isDone: false },
            }),
        },

        deleteTodo: (state, action) => {
            state.todos = state.todos.filter((todo) => todo.id !== action.payload);
        },

        toggleTodo: (state, action) => {
            const todo = state.todos.find((todo) => todo.id === action.payload);
            if (todo) {
                todo.isDone = !todo.isDone;
            }
        },

        clearCompleted: (state) => {
            state.todos = state.todos.filter((todo) => !todo.isDone);
        },

        setFilter: (state, action) => {
            state.filter = action.payload;
        },
    },
});

export const { addTodo, deleteTodo, toggleTodo, clearCompleted, setFilter } =
    todoSlice.actions;

export const selectTodos = (state) => state.todo.todos;
export const selectFilter = (state) => state.todo.filter;

export default todoSlice.reducer;
