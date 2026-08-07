/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: ["class", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        appBg: "var(--bg-color)",
        appDarkBg: "var(--dark-bg)",
        appCardBg: "var(--card-bg)",
        appText: "var(--text-color)",
        appTextMuted: "var(--text-muted)",
        appBorder: "var(--border-color)",
        appNavBg: "var(--nav-bg)",
        appInputBg: "var(--input-bg)",
        accent: "var(--accent)",
        success: "var(--success)",
        error: "var(--error)",
        warning: "var(--warning)",
      },
      backgroundImage: {
        'primary-gradient': 'linear-gradient(135deg, #8B5CF6 0%, #3B82F6 100%)',
      },
      boxShadow: {
        'app': 'var(--shadow)',
      }
    },
  },
  plugins: [],
}
