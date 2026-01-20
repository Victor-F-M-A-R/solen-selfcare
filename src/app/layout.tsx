import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

import { SmoothScroll } from '@/components/providers/smooth-scroll';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title:
    'Solen | Atendimento e Agendamento no Piloto Automático pelo WhatsApp',
  description:
    'A Solen qualifica leads de transplante capilar, responde dúvidas, coleta dados essenciais e agenda em 24/7. Reduza no-show e aumente a Taxa de Comparecimento (Show-rate).',
  keywords: [
    'transplante capilar',
    'agendamento automático',
    'IA para clínicas',
    'WhatsApp automático',
    'reduzir no-show',
    'clínica capilar',
    'FUE',
    'FUT',
  ],
  authors: [{ name: 'Solen AI' }],
  creator: 'Solen AI',
  openGraph: {
    title: 'Solen | Piloto Automático para Clínicas de Transplante Capilar',
    description:
      'IA que qualifica leads e agenda consultas 24/7 via WhatsApp. Menos no-show, mais show-rate e agenda confirmada.',
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Solen',
    url: 'https://solencorp.com.br',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Solen | Piloto Automático para Clínicas de Transplante Capilar',
    description:
      'IA que qualifica leads e agenda consultas 24/7 via WhatsApp.',
    creator: '@solen_ai',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        {process.env.NEXT_PUBLIC_GA4_ID && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA4_ID}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${process.env.NEXT_PUBLIC_GA4_ID}');
                `,
              }}
            />
          </>
        )}

        {process.env.NEXT_PUBLIC_META_PIXEL_ID && (
          <script
            dangerouslySetInnerHTML={{
              __html: `
                !function(f,b,e,v,n,t,s)
                {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src=v;s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)}(window, document,'script',
                'https://connect.facebook.net/en_US/fbevents.js');
                fbq('init', '${process.env.NEXT_PUBLIC_META_PIXEL_ID}');
                fbq('track', 'PageView');
              `,
            }}
          />
        )}
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-slate-950 font-sans text-slate-50 antialiased`}
      >
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
