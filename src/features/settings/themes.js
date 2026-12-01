const base = import.meta.env.BASE_URL;

export const THEMES = [
    { id: 'mountains', name: 'Misty mountains', image: `${base}themes/mountains.svg` },
    { id: 'forest', name: 'Pine forest', image: `${base}themes/forest.svg` },
    { id: 'sunset', name: 'Ocean sunset', image: `${base}themes/sunset.svg` },
    { id: 'night', name: 'Starry night', image: `${base}themes/night.svg` },
    { id: 'dunes', name: 'Golden dunes', image: `${base}themes/dunes.svg` },
];

export const FONTS = [
    {
        id: 'modern',
        name: 'Modern',
        display: "'Bricolage Grotesque', 'Segoe UI', system-ui, sans-serif",
        body: "'Bricolage Grotesque', 'Segoe UI', system-ui, sans-serif",
        scale: 1,
    },
    {
        id: 'elegant',
        name: 'Elegant',
        display: "'Playfair Display', Georgia, serif",
        body: "'DM Sans', 'Segoe UI', system-ui, sans-serif",
        scale: 1,
    },
    {
        id: 'rounded',
        name: 'Friendly',
        display: "'Quicksand', 'Segoe UI', system-ui, sans-serif",
        body: "'Quicksand', 'Segoe UI', system-ui, sans-serif",
        scale: 1,
    },
    {
        id: 'handwritten',
        name: 'Handwritten',
        display: "'Caveat', 'Segoe Script', cursive",
        body: "'Nunito', 'Segoe UI', system-ui, sans-serif",
        scale: 1.3,
    },
    {
        id: 'clean',
        name: 'Clean',
        display: "'Poppins', 'Segoe UI', system-ui, sans-serif",
        body: "'Poppins', 'Segoe UI', system-ui, sans-serif",
        scale: 0.92,
    },
];

export const PRIORITIES = [
    { id: 'low', label: 'Low' },
    { id: 'medium', label: 'Medium' },
    { id: 'high', label: 'High' },
];
