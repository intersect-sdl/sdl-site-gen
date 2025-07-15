/** @type {import('tailwindcss').Config} */
module.exports = {
    theme: {
      extend: {
        typography: {
          lg: {
            css: {
                p: {
                    color: '#333',
                    fontSize: 'rem(32)',
                    lineHeight: 'calc(16 * 1.618)',
                },
            },
          },
        },
      },
    },
  }