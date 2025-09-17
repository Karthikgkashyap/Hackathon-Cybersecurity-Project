module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js"],
  theme: {
    extend: {
      colors: {
        // Primary Colors
        primary: {
          DEFAULT: "#1E3A5F", // deep-navy
          50: "#F0F4F8", // deep-navy-50
          100: "#D9E2EC", // deep-navy-100
          200: "#BCCCDC", // deep-navy-200
          300: "#9FB3C8", // deep-navy-300
          400: "#829AB1", // deep-navy-400
          500: "#627D98", // deep-navy-500
          600: "#486581", // deep-navy-600
          700: "#334E68", // deep-navy-700
          800: "#243B53", // deep-navy-800
          900: "#1E3A5F", // deep-navy-900
        },
        // Secondary Colors
        secondary: {
          DEFAULT: "#4A90A4", // blue-gray-600
          50: "#F0F9FF", // blue-gray-50
          100: "#E0F2FE", // blue-gray-100
          200: "#BAE6FD", // blue-gray-200
          300: "#7DD3FC", // blue-gray-300
          400: "#38BDF8", // blue-gray-400
          500: "#0EA5E9", // blue-gray-500
          600: "#4A90A4", // blue-gray-600
          700: "#0369A1", // blue-gray-700
          800: "#075985", // blue-gray-800
          900: "#0C4A6E", // blue-gray-900
        },
        // Accent Colors
        accent: {
          DEFAULT: "#E67E22", // orange-600
          50: "#FFF7ED", // orange-50
          100: "#FFEDD5", // orange-100
          200: "#FED7AA", // orange-200
          300: "#FDBA74", // orange-300
          400: "#FB923C", // orange-400
          500: "#F97316", // orange-500
          600: "#E67E22", // orange-600
          700: "#C2410C", // orange-700
          800: "#9A3412", // orange-800
          900: "#7C2D12", // orange-900
        },
        // Background Colors
        background: "#FAFBFC", // gray-50
        surface: "#FFFFFF", // white
        // Text Colors
        text: {
          primary: "#2C3E50", // slate-700
          secondary: "#7F8C8D", // gray-500
        },
        // Status Colors
        success: {
          DEFAULT: "#27AE60", // green-600
          50: "#F0FDF4", // green-50
          100: "#DCFCE7", // green-100
          200: "#BBF7D0", // green-200
          300: "#86EFAC", // green-300
          400: "#4ADE80", // green-400
          500: "#22C55E", // green-500
          600: "#27AE60", // green-600
          700: "#15803D", // green-700
          800: "#166534", // green-800
          900: "#14532D", // green-900
        },
        warning: {
          DEFAULT: "#F39C12", // amber-500
          50: "#FFFBEB", // amber-50
          100: "#FEF3C7", // amber-100
          200: "#FDE68A", // amber-200
          300: "#FCD34D", // amber-300
          400: "#FBBF24", // amber-400
          500: "#F39C12", // amber-500
          600: "#D97706", // amber-600
          700: "#B45309", // amber-700
          800: "#92400E", // amber-800
          900: "#78350F", // amber-900
        },
        error: {
          DEFAULT: "#E74C3C", // red-600
          50: "#FEF2F2", // red-50
          100: "#FEE2E2", // red-100
          200: "#FECACA", // red-200
          300: "#FCA5A5", // red-300
          400: "#F87171", // red-400
          500: "#EF4444", // red-500
          600: "#E74C3C", // red-600
          700: "#B91C1C", // red-700
          800: "#991B1B", // red-800
          900: "#7F1D1D", // red-900
        },
        // Border Colors
        border: {
          DEFAULT: "#E1E8ED", // gray-200
          light: "#F3F4F6", // gray-100
        },
      },
      fontFamily: {
        // Headings
        inter: ['Inter', 'sans-serif'],
        // Body
        'source-sans': ['Source Sans Pro', 'sans-serif'],
        // Captions
        roboto: ['Roboto', 'sans-serif'],
        // Data
        'jetbrains-mono': ['JetBrains Mono', 'monospace'],
        // Default overrides
        sans: ['Inter', 'Source Sans Pro', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
      },
      boxShadow: {
        'forensic-sm': '0 2px 4px rgba(30, 58, 95, 0.1)',
        'forensic-md': '0 4px 8px rgba(30, 58, 95, 0.12)',
        'forensic-lg': '0 8px 16px rgba(30, 58, 95, 0.15)',
        'forensic-xl': '0 8px 24px rgba(30, 58, 95, 0.15)',
        'verdict-success': '0 0 0 1px rgb(187 247 208), 0 4px 12px rgba(39, 174, 96, 0.15)',
        'verdict-warning': '0 0 0 1px rgb(253 230 138), 0 4px 12px rgba(243, 156, 18, 0.15)',
        'verdict-error': '0 0 0 1px rgb(254 202 202), 0 4px 12px rgba(231, 76, 60, 0.15)',
      },
      borderRadius: {
        'forensic': '8px',
        'forensic-sm': '4px',
      },
      animation: {
        'pulse-border': 'pulse-border 1.5s ease-in-out infinite',
        'fade-in': 'fadeIn 200ms ease-out',
        'slide-up': 'slideUp 300ms cubic-bezier(0.4, 0.0, 0.2, 1)',
      },
      keyframes: {
        'pulse-border': {
          '0%, 100%': { borderColor: '#E67E22' },
          '50%': { borderColor: '#FB923C' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      transitionTimingFunction: {
        'forensic': 'cubic-bezier(0.4, 0.0, 0.2, 1)',
      },
      backdropBlur: {
        'forensic': '8px',
      },
    },
  },
  plugins: [],
}