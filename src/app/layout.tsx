import type { Metadata } from 'next';
import './globals.css';
import './themes.css';
import TopBar from '@/components/TopBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileBottomNav from '@/components/MobileBottomNav';
import ThemeSwitcher from '@/components/ThemeSwitcher';

export const metadata: Metadata = {
  title: 'cutegiz. | E-Commerce Store',
  description: 'Premium modern e-commerce platform',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="theme-1">
      <body>
        <TopBar />
        <Header />
        <main>{children}</main>
        <Footer />
        <MobileBottomNav />
        <ThemeSwitcher />
      </body>
    </html>
  );
}
