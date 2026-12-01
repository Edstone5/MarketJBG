const { colors } = require('@emprende/ui/theme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: colors.primary,
        accent: colors.accent,
        success: colors.success,
        warning: colors.warning,
        danger: colors.danger,
        neutral: colors.neutral,
        // Nombres semánticos del diseño de Figma Make (mismos valores que la web).
        navy: colors.navy,
        brand: colors.brand,
        brand2: colors.brand2,
        sky: colors.sky,
        tint: colors.tint,
        page: colors.page,
        ink: colors.ink,
        mute: colors.mute,
        ok: colors.ok,
        warn: colors.warn,
        whatsapp: colors.whatsapp,
      },
    },
  },
  plugins: [],
};
