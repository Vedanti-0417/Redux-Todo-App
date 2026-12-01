import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { CATS, THEMES } from '../features/theme/themes';
import { removeCustomImage, selectTheme, setCat, setCustomImage, setTheme, toggleSound } from '../features/theme/themeSlice';

// Shrinks big photos so they fit in localStorage and load fast.
function readPhoto(file) {
    return new Promise((resolve, reject) => {
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
            const scale = Math.min(1, 1600 / Math.max(img.width, img.height));
            const canvas = document.createElement('canvas');
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
            URL.revokeObjectURL(url);
            resolve(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.onerror = () => {
            URL.revokeObjectURL(url);
            reject(new Error('read'));
        };
        img.src = url;
    });
}

export default function ThemePicker() {
    const { name, image, cat, sound } = useSelector(selectTheme);
    const dispatch = useDispatch();
    const [open, setOpen] = useState(false);
    const [error, setError] = useState('');
    const root = useRef(null);
    const fileInput = useRef(null);

    useEffect(() => {
        if (!open) return;
        const away = (e) => root.current && !root.current.contains(e.target) && setOpen(false);
        const esc = (e) => e.key === 'Escape' && setOpen(false);
        document.addEventListener('pointerdown', away);
        document.addEventListener('keydown', esc);
        return () => {
            document.removeEventListener('pointerdown', away);
            document.removeEventListener('keydown', esc);
        };
    }, [open]);

    const onFile = async (e) => {
        const file = e.target.files?.[0];
        e.target.value = '';
        if (!file) return;
        if (!file.type.startsWith('image/')) {
            setError('Please choose an image file (JPG, PNG or WebP).');
            return;
        }
        try {
            dispatch(setCustomImage(await readPhoto(file)));
            setError('');
        } catch {
            setError('That image could not be read. Try a different one.');
        }
    };

    return (
        <div className="themes" ref={root}>
            <button
                type="button"
                className="themes__btn themes__btn--icon"
                aria-pressed={sound}
                aria-label={sound ? 'Mute cat sounds' : 'Unmute cat sounds'}
                title={sound ? 'Sound on' : 'Sound off'}
                onClick={() => dispatch(toggleSound())}
            >
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                    <path d="M4 9v6h4l5 4V5L8 9H4z" />
                    {sound ? <path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12" /> : <path d="M16.5 9.5l5 5M21.5 9.5l-5 5" />}
                </svg>
            </button>
            <button type="button" className="themes__btn" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                    <path d="M12 3a9 9 0 100 18c1.4 0 2-.9 2-1.8 0-1.2-1-1.5-1-2.7 0-1 .8-1.5 1.8-1.5H17a4 4 0 004-4c0-4.4-4-8-9-8z" />
                    <circle cx="7.5" cy="11" r="1" /><circle cx="10" cy="7" r="1" /><circle cx="15" cy="7.5" r="1" />
                </svg>
                Theme
            </button>

            {open && (
                <div className="themes__panel" role="dialog" aria-label="Choose a theme">
                    <p className="themes__heading">Choose a theme</p>
                    <div className="themes__grid">
                        {THEMES.map((t) => (
                            <button
                                key={t.id}
                                type="button"
                                className="themes__tile"
                                aria-pressed={name === t.id}
                                onClick={() => dispatch(setTheme(t.id))}
                            >
                                <span className="themes__thumb" style={{ background: t.preview }} />
                                {t.name}
                            </button>
                        ))}
                        <button
                            type="button"
                            className="themes__tile"
                            aria-pressed={name === 'custom'}
                            onClick={() => (image ? dispatch(setTheme('custom')) : fileInput.current.click())}
                        >
                            <span
                                className={`themes__thumb ${image ? '' : 'themes__thumb--empty'}`}
                                style={image ? { backgroundImage: `url(${image})` } : undefined}
                            >
                                {!image && '+'}
                            </span>
                            {image ? 'Your photo' : 'Upload photo'}
                        </button>
                    </div>

                    {image && (
                        <div className="themes__actions">
                            <button type="button" onClick={() => fileInput.current.click()}>Replace photo</button>
                            <button type="button" onClick={() => dispatch(removeCustomImage())}>Remove</button>
                        </div>
                    )}
                    <p className="themes__heading themes__heading--sub">Mochi's fur</p>
                    <div className="themes__cats" role="group" aria-label="Cat colour">
                        {CATS.map((c) => (
                            <button
                                key={c.id}
                                type="button"
                                className="swatch"
                                style={{ '--c': c.color }}
                                aria-pressed={cat === c.id}
                                aria-label={c.name}
                                title={c.name}
                                onClick={() => dispatch(setCat(c.id))}
                            />
                        ))}
                    </div>
                    {error && <p className="themes__error" role="alert">{error}</p>}
                    <input ref={fileInput} type="file" accept="image/*" hidden onChange={onFile} />
                </div>
            )}
        </div>
    );
}
