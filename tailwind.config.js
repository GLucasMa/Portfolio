/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        Teal: '#39B3AE',
        // Darker teal for text/icons on light backgrounds (>= 4.5:1 contrast)
        TealText: '#11807A',
        // Darkened from #FF5733 so white button text reaches >= 4.5:1 contrast
        Orange: '#D4380D',
        Orangehv: '#aa3d26',
      },
    },
  },
  plugins: [],
};
