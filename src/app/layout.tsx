import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Geist_Mono } from 'next/font/google';
import './globals.css';

const clashDisplay = localFont({
  src: '../../public/fonts/ClashDisplay-Regular.otf',
  variable: '--font-clash-display',
  display: 'swap',
});

const quaranta = localFont({
  src: '../../public/fonts/Qaranta Bold.otf',
  variable: '--font-quaranta',
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'WW-Teck | Elite Next.js & Tailwind CSS Web Development Agency',
  description:
    'WW-Teck is a premier website development studio. We build ultra-fast Next.js web applications, headless e-commerce platforms, and high-converting custom platforms with 99+ Lighthouse performance.',
  keywords: [
    'WW-Teck',
    'Next.js Web Development Agency',
    'Tailwind CSS Web Studio',
    'Custom Web Applications',
    'Headless E-Commerce Studio',
    'Next.js 16 App Router',
    'Sub-Second Web Speed',
    'Core Web Vitals Optimization',
  ],
  authors: [{ name: 'WW-Teck Web Studio' }],
  icons: {
    icon: '/WW-favicon.png',
    shortcut: '/WW-favicon.png',
    apple: '/WW-favicon.png',
  },
  openGraph: {
    title: 'WW-Teck | High-Performance Next.js Web Studio',
    description: 'We build ultra-fast Next.js web applications that scale and convert.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${clashDisplay.variable} ${quaranta.variable} ${geistMono.variable} h-full antialiased dark`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='light'){document.documentElement.classList.remove('dark');document.documentElement.classList.add('light');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-black text-white font-sans transition-colors duration-300">{children}</body>
    </html>
  );
}
