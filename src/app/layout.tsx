import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: { default: 'GitGrade — GitHub Profile & Repo Analyzer', template: '%s · GitGrade' },
  description:
    'Analyze any GitHub profile or repository and get an instant score, grade, and actionable insights.',
  keywords: ['github', 'developer', 'profile', 'analyzer', 'score', 'grade', 'repo'],
  openGraph: {
    title: 'GitGrade',
    description: 'Score and grade any GitHub profile or repository.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Outfit:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        {/* Prevent flash of wrong theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){
              var t=localStorage.getItem('gitgrade-theme');
              var s=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
              if((t||s)==='dark') document.documentElement.classList.add('dark');
            })()`,
          }}
        />
      </head>
      <body className="bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 min-h-screen antialiased">
        <Header />
        <main className="max-w-5xl mx-auto px-5 pb-8">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
