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
        // Hero status line: wipes open character by character. Clipping rather
        // than animating width keeps the element sized by its own text, so the
        // Italian and English strings do not need matching hard-coded widths.
        type: {
          from: { clipPath: 'inset(0 100% 0 0)' },
          to: { clipPath: 'inset(0 0 0 0)' },
        },
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        // A tracking band drifting down the screen, like a misaligned VHS head.
        tracking: {
          '0%': { transform: 'translateY(-12vh)' },
          '100%': { transform: 'translateY(112vh)' },
        },
        // Mains-hum brightness wobble. Deliberately tiny: readable > authentic.
        flicker: {
          '0%, 100%': { opacity: '0.28' },
          '48%': { opacity: '0.32' },
          '50%': { opacity: '0.2' },
          '52%': { opacity: '0.33' },
        },
        // Footer horizon: the grid runs toward the viewer one cell per cycle.
        gridRun: {
          from: { backgroundPosition: '0 0' },
          to: { backgroundPosition: '0 60px' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        pulseRing: {
          '0%': { opacity: '0.75', transform: 'scale(1)' },
          '70%, 100%': { opacity: '0', transform: 'scale(1.9)' },
        },
        // Card hover: a single scanline sweeps top to bottom.
        sweep: {
          from: { transform: 'translateY(-100%)' },
          to: { transform: 'translateY(1000%)' },
        },
        drift: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(4%, -6%, 0) scale(1.12)' },
        },
        driftAlt: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1.08)' },
          '50%': { transform: 'translate3d(-5%, 5%, 0) scale(1)' },
        },
      },
      animation: {
        blink: 'blink 1.1s steps(1) infinite',
        tracking: 'tracking 9s linear infinite',
        flicker: 'flicker 4.5s steps(1) infinite',
        'grid-run': 'gridRun 2.4s linear infinite',
        marquee: 'marquee 40s linear infinite',
        'pulse-ring': 'pulseRing 2.4s cubic-bezier(0.16, 1, 0.3, 1) infinite',
        sweep: 'sweep 1.4s linear infinite',
        drift: 'drift 24s ease-in-out infinite',
        'drift-alt': 'driftAlt 30s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
