import './bootstrap';
import '../css/app.css';

// Ziggy (route helper)
import { Ziggy } from './ziggy';
import { route } from 'ziggy-js';

window.Ziggy = window.Ziggy || Ziggy;
window.route = window.route || route;

import { createRoot } from 'react-dom/client';
import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';

const appName = import.meta.env.VITE_APP_NAME || '';

createInertiaApp({
    title: (title) => title || appName,
    resolve: (name) => resolvePageComponent(`./Pages/${name}.jsx`, import.meta.glob('./Pages/**/*.jsx')),
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(<App {...props} />);
    },
    progress: {
        color: '#4B5563',
    },
});
