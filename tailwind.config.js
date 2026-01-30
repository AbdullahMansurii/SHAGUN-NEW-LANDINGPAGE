/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,jsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Main Brand Colors
                primary: {
                    DEFAULT: '#4A9FD8', // Sky Blue
                    dark: '#3A8FC8',
                    light: '#5CB3E6',
                    50: '#EBF5FB',
                    100: '#D6EBF7',
                    200: '#ADD7EF',
                    300: '#84C3E7',
                    400: '#5BAFDF',
                    500: '#4A9FD8',
                    600: '#3A8FC8',
                    700: '#2E7AB3',
                    800: '#23649E',
                    900: '#1A4D89',
                },
                secondary: {
                    DEFAULT: '#7C8B9F', // Cool Silver
                    dark: '#6C7A8F',
                    light: '#8C9BAF',
                    50: '#F5F7F9',
                    100: '#EBEEF3',
                    200: '#D7DDE7',
                    300: '#C3CCDB',
                    400: '#AFBBCF',
                    500: '#7C8B9F',
                    600: '#6C7A8F',
                    700: '#5C697F',
                    800: '#4C586F',
                    900: '#3C475F',
                },
                accent: {
                    DEFAULT: '#5CB3E6', // Light Blue
                    dark: '#4CA3D6',
                    light: '#6CC3F6',
                },
                // Neutral Palette
                dark: {
                    DEFAULT: '#0F1419', // Deep Charcoal
                    light: '#1A1F2E', // Darker Slate
                    lighter: '#252B3A', // Elevated Slate
                },
                surface: '#252B3A',
                // Text Colors
                text: {
                    primary: '#E8EDF2', // Off White
                    secondary: '#B0BAC8', // Light Gray
                    muted: '#6C7A8F', // Muted Gray
                },
                // Functional Colors
                success: '#3ECFA0',
                warning: '#F5A623',
                error: '#E94560',
                info: '#4A9FD8',
            },
            fontFamily: {
                sans: ['DM Sans', 'system-ui', 'sans-serif'],
                display: ['Outfit', 'DM Sans', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'gradient-primary': 'linear-gradient(135deg, #4A9FD8 0%, #5CB3E6 100%)',
                'gradient-secondary': 'linear-gradient(135deg, #7C8B9F 0%, #8C9BAF 100%)',
                'gradient-hero': 'linear-gradient(135deg, #4A9FD8 0%, #7C8B9F 100%)',
                'gradient-accent': 'linear-gradient(180deg, rgba(74,159,216,0.1) 0%, transparent 100%)',
                'gradient-dark': 'linear-gradient(135deg, #0F1419 0%, #1A1F2E 100%)',
            },
            boxShadow: {
                'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.3)',
                'DEFAULT': '0 1px 3px 0 rgba(0, 0, 0, 0.4), 0 1px 2px -1px rgba(0, 0, 0, 0.4)',
                'md': '0 4px 6px -1px rgba(0, 0, 0, 0.4), 0 2px 4px -2px rgba(0, 0, 0, 0.4)',
                'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.5), 0 4px 6px -4px rgba(0, 0, 0, 0.5)',
                'glow': '0 0 20px rgba(74, 159, 216, 0.3)',
                'glow-lg': '0 0 30px rgba(74, 159, 216, 0.4)',
            },
            backdropBlur: {
                xs: '2px',
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'gradient': 'gradient 8s linear infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                gradient: {
                    '0%, 100%': { backgroundPosition: '0% 50%' },
                    '50%': { backgroundPosition: '100% 50%' },
                },
            },
        },
    },
    plugins: [],
}
