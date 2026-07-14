import { defineConfig } from 'vite'
import handlebars from 'vite-plugin-handlebars'
import { resolve } from 'path'

export default defineConfig({
    plugins: [
        handlebars({
            partialDirectory: resolve(__dirname, 'src/partials'),
        }),
    ],
    build: {
        rollupOptions: {
            output: {
                // Скрипты без хэшей в папку js
                entryFileNames: 'js/[name].js',
                chunkFileNames: 'js/[name].js',

                // Распределяем ресурсы по папкам для бэкенда
                assetFileNames: (assetInfo) => {
                    if (!assetInfo.name) return 'assets/[name].[ext]';

                    const name = assetInfo.name;

                    if (name.endsWith('.css')) {
                        return 'css/[name].[ext]';
                    }
                    if (/\.(png|jpe?g|gif|svg|webp|avif)$/i.test(name)) {
                        return 'img/[name].[ext]';
                    }
                    if (/\.(woff2?|eot|ttf|otf)$/i.test(name)) {
                        return 'fonts/[name].[ext]';
                    }
                    return 'assets/[name].[ext]';
                },
            },
        },
    },
})
