/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Retrowave neons. Used for structure, borders, labels and headings —
        // never for body paragraphs, which is what makes neon sites unreadable.
        neon: {
          magenta: '#FF2E97',
          pink: '#FF74C4',
          violet: '#9B4DFF',
          blue: '#3D7BFF',
          cyan: '#00E5FF',
          amber: '#FFA92E',
          // Terminal/status readouts only. Nothing else gets to be green.
          phosphor: '#3DFF88',
        },
        // Page surfaces. Violet-black, because a CRT is never pure #000.
        void: {
          950: '#050310',
          900: '#0A0616',
          850: '#100A20',
          800: '#17102D',
          700: '#22183F',
        },
        // Text ramp. haze-200 is the body colour and clears AA on void-900.
        haze: {
          100: '#EDE9FA',
          200: '#C7C1E2',
          300: '#9990BE',
          400: '#6E6693',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['"Chakra Petch"', 'Impact', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Consolas', 'monospace'],
      },
      maxWidth: {
        content: '78rem',
      },
      transitionTimingFunction: {
        expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        pulseRing: {
          '0%': { opacity: '0.75', transform: 'scale(1)' },
          '70%, 100%': { opacity: '0', transform: 'scale(1.9)' },
        },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        'pulse-ring': 'pulseRing 2.4s cubic-bezier(0.16, 1, 0.3, 1) infinite',
      },
    },
  },
  plugins: [],
};
