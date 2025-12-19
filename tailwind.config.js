/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
    fontFamily:{
          knewave: ['"Knewave"', 'cursive'],
          inspiration: ['"Inspiration"', 'cursive'],
          just: ['"Just Another Hand"', 'cursive'],


},

      colors: {
        primary: "#690073", // Bleu profond
        secondary: "#C9A646", // Or doux
        light: "#F8F9FB", // Gris perle
        accent: "#3BAE8C", // Vert menthe
        textMain: "#1E1E1E",
        textSecondary: "#5A5A5A",
      
        orange_button1:'#ED9005',
        orange_button2:"#FCB81A",
        plum_button1:"#520C24",
        plum_button2:"#690073",
        kiwi_button1:"#9DC11E",
        kiwi_button2:"#5D933A",
        fraise_button:"#FF0000"
      },



      backgroundImage:{
        water:'/vague.png'
      }
    },
  },
  plugins: [],
};
