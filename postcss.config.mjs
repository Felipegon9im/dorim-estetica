// Tailwind via PostCSS: funciona tanto no Webpack (build da Hostinger) quanto no Turbopack (npm run dev).
const config = { plugins: { "@tailwindcss/postcss": {} } };
export default config;
