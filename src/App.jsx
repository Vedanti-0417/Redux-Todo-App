import { useSelector } from 'react-redux';
import Todo from './components/Todo.jsx';
import Scene from './components/Scene.jsx';
import ThemePicker from './components/ThemePicker.jsx';
import { selectTheme } from './features/theme/themeSlice';

export default function App() {
    const { name, image, cat } = useSelector(selectTheme);

    return (
        <div className="stage" data-theme={name} data-cat={cat}>
            <Scene name={name} image={image} />
            <ThemePicker />
            <main className="app">
                <Todo />
            </main>
        </div>
    );
}
