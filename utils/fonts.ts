import localFont from 'next/font/local';

export const pokedexFont = localFont({
  src: [
    {
        path:'../src/fonts/VT323-Regular.ttf',
        weight: '400',
        style: 'normal',
    },
  ],
  variable: '--font-pokedexFont',
});