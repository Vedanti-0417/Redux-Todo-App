export const THEMES = [
    { id: 'forest', name: 'Misty forest', preview: 'linear-gradient(160deg,#0a2622,#1d6b50 60%,#9fd9b3)' },
    { id: 'sunrise', name: 'Mountain sunrise', preview: 'linear-gradient(160deg,#2b1b5a,#c2457a 55%,#ffb35c)' },
    { id: 'ocean', name: 'Calm ocean', preview: 'linear-gradient(160deg,#0a2a4a,#1d6fa5 55%,#7fd4e6)' },
    { id: 'midnight', name: 'Starry night', preview: 'linear-gradient(160deg,#05061a,#1a2160 60%,#4a2f85)' },
];

export const THEME_IDS = [...THEMES.map((t) => t.id), 'custom'];

export const CATS = [
    { id: 'snow', name: 'Snow', color: '#f6f1ea' },
    { id: 'silver', name: 'Silver', color: '#c9cfd8' },
    { id: 'ginger', name: 'Ginger', color: '#f3a65a' },
    { id: 'smoke', name: 'Smoke', color: '#5b5f6e' },
];

export const CAT_IDS = CATS.map((c) => c.id);
