import './globals.css';
import ClientLayout from '../components/ClientLayout';

export const metadata = {
  title: 'Education Gateway - AI Powered Marketing Automation',
  description: 'Enterprise AI Marketing Automation Platform for Educational Institutions',
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/logo.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen bg-[var(--color-bg-dark)] text-white" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>
        <div className="mesh-gradient" />
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}
