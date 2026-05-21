//конфиг для использования вите в качестве сборщика
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';

export default defineConfig({
    plugins: [
        svgr({ exportAsDefault: true }),//Обработка SVG как React компонентов
        react(),// Поддержка React
    ],
    resolve: {
        alias: [
            { find: '@', replacement: '/src' },//вместо @ будет /src
        ],
    },
    define: {       //учит проект понимать глобальные переменные
        __IS_DEV__: JSON.stringify(true),
        __API__: JSON.stringify('http://localhost:8000'),
        __PROJECT__: JSON.stringify('frontend'),
    },
});
