// layout.tsx
// Layout global com Navbar e Footer fixos
import '../styles/globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import React from 'react';

export const metadata = {
  title: "IndieMusic - Música Independente",
  description: "Plataforma fictícia para artistas independentes. Protótipo Next.js 13+.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <Navbar />
        <div className="content-wrapper">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
