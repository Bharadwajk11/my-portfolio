/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ["var(--font-inter)", "system-ui", "sans-serif"],
                heading: ["var(--font-outfit)", "var(--font-inter)", "sans-serif"],
            },
            colors: {
                dark: {
                    DEFAULT: "#121212",
                    100: "#1a1a1a",
                    200: "#222222",
                    300: "#2a2a2a",
                    400: "#333333",
                },
                accent: {
                    DEFAULT: "#c4a35a",
                    light: "#e0c878",
                    dim: "#8a7340",
                },
            },
        },
    },
    plugins: [],
};
