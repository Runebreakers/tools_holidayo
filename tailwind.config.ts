/** @type {import('tailwindcss').Config} */
module.exports = {
    plugins: [require('daisyui')],
    daisyui: {
        themes: ['light', 'dark'],
    },
    safelist: [
        'bg-primary',
        'text-primary',
        'badge-primary',
        'bg-success',
        'text-success',
        'badge-success',
        'bg-error',
        'text-error',
        'badge-error',
        'bg-warning',
        'text-warning',
        'badge-warning',
        'select-primary',
        'select-success',
        'select-error',
        'select-warning',
    ],
};
