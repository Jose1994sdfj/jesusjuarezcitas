import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { defineConfig } from 'vite'

export default defineConfig({
    plugins: [
        react(),
        VitePWA({
            registerType: 'autoUpdate',
            includeAssets: ['favicon.svg', 'barber-icon.svg'],
            manifest: {
                name: 'Jesús Juárez Barber',
                short_name: 'Juárez Barber',
                description: 'Reserva y administra tus citas de barbería.',
                theme_color: '#171511',
                background_color: '#f7f5ef',
                display: 'standalone',
                start_url: '/',
                icons: [{
                    src: '/barber-icon.svg',
                    sizes: 'any',
                    type: 'image/svg+xml',
                    purpose: 'any maskable',
                }],
            },
        }),
    ],
})