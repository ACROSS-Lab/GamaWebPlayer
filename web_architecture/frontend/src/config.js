const rawBackendUrl = import.meta.env.VITE_BACKEND_URL?.trim();

let apiBase = '/api';
let socketUrl = undefined;

if (rawBackendUrl) {
    const backendUrl = new URL(rawBackendUrl);

    if (
        !['http:', 'https:'].includes(backendUrl.protocol) ||
        backendUrl.pathname !== '/' ||
        backendUrl.search ||
        backendUrl.hash
    ) {
        throw new Error('VITE_BACKEND_URL must be an HTTP(S) origin');
    }

    apiBase = backendUrl.origin;
    socketUrl = backendUrl.origin;
}

export const API_BASE = apiBase;
export const SOCKET_URL = socketUrl;