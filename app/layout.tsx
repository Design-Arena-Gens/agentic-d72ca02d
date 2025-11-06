import { CartProvider } from '@/context/cart-context';
import '@/app/globals.css';
import { Metadata } from 'next';
import { Inter, Sora } from 'next/font/google';
import Footer from '@/components/footer';
import Header from '@/components/header';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter'
});

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora'
});

export const metadata: Metadata = {
  title: 'VogueSphere | Contemporary Fashion Boutique',
  description:
    'Discover a curated collection of contemporary fashion essentials, featuring exclusive drops and elevated everyday pieces.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="bg-white font-body text-brand antialiased">
        <CartProvider>
          <div className="flex min-h-screen flex-col bg-white">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
