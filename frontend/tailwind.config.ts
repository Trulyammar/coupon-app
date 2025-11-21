import type { Config } from 'tailwindcss'

const config: Config = {
    content: [
        './pages/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        './app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                primary: '#2563eb', // Blue 600
                secondary: '#475569', // Slate 600
                accent: '#f59e0b', // Amber 500
            },
        },
    },
    plugins: [],
}
export default config
