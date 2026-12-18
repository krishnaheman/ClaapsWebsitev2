import { Archivo, Atkinson_Hyperlegible_Next } from 'next/font/google';

export const archivo = Archivo({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-archivo',
  display: 'swap',
});

export const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-atkinson',
  display: 'swap',
});
