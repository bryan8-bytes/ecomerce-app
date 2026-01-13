import axios from 'axios';
window.axios = axios;
window.axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';

// If Ziggy is injected via Blade (@routes), make sure `route()` is available globally early
if (typeof window !== 'undefined' && typeof window.Ziggy !== 'undefined') {
    import('ziggy-js').then(({ default: route }) => {
        window.route = window.route || route;
    }).catch(() => {});
}
