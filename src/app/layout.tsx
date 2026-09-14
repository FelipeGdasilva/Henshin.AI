import { Roboto_Condensed } from 'next/font/google';
import './globals.css';


const robotoCondensed = Roboto_Condensed({
  subsets: ['latin'],
  weight: ['400', '600', '700'], 
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={robotoCondensed.className}>
        {children}
      </body>
    </html>
  );
}