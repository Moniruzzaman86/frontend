/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'selector',
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    theme: {
        screens: {
            sm: '390px',
            md: '768px',
            lg: '1024px',
            xl: '1280px',
            '2xl': '1536px',
        },
        extend: {
            fontFamily: {
                inter: ['"Inter Variable"', '"Anek Bangla Variable"', 'sans-serif'],
                sans: ['"Inter Variable"', '"Anek Bangla Variable"', 'sans-serif'],
            },
            colors: {
                danger: 'red',
                ink: '#0b0b0d',
                amber: { DEFAULT: '#ffc531' },
                navy: '#0c1a36',
                slate: { DEFAULT: '#62636b' },
                mist: '#f4f4f6',
                line: '#e4e4e8',
                signal: '#e3121b',
                garnet: '#4a070d',
                stock: '#0b7a3b',
            },
        },
    },
    plugins: [],
}
