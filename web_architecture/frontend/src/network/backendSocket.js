import {io} from 'socket.io-client';
import { SOCKET_URL } from '../config.js';

export const socket = io(SOCKET_URL);

socket.on('connect', () => {
    console.log('Connected to backend: ', socket.id);
});

socket.on('disconnect', () => {
    console.log('Disconnected from backend');
});
