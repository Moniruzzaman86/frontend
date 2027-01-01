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
            backgroundImage: {
                skycream: 'linear-gradient(100deg, #dceffa 0%, #eef6fa 50%, #fdf7ea 100%)',
            },
            colors: {
                danger: 'red',
                ink: '#0b0b0d',
                navy: '#0c1a36',
                slate: { DEFAULT: '#62636b' },
                mist: '#f4f4f6',
                line: '#e4e4e8',
                signal: '#e3121b',
                stock: '#0b7a3b',
            },
        },
    },
    plugins: [],
}
