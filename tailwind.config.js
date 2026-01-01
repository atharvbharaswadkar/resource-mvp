/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'resource-green': '#2e7d32', // Sustainable green
                'resource-light': '#e8f5e9', // Light background green
            }
        },
    },
    plugins: [],
}
