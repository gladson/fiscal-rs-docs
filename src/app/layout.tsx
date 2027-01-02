import { Providers } from '@/components/providers';
import './global.css';
import { Inter } from 'next/font/google';
import type { Metadata } from 'next';

const inter = Inter({
  subsets: ['latin'],
});

const prefix = process.env.NEXT_PUBLIC_BASE_PATH || "";
const canonicalPrefix = process.env.NEXT_PUBLIC_BASE_PATH || "/fiscal-rs-docs";
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://gladson.github.io"),
  alternates: { canonical: `${canonicalPrefix}/` },
  title: {
    default: 'FiscalBR',
    template: '%s | FiscalBR',
  },
  description: 'Biblioteca Rust de alta performance para documentos fiscais brasileiros (NF-e / NFC-e)',
  icons: {
    icon: [
      { url: `${prefix}/favicon.ico`, sizes: '48x48' },
      { url: `${prefix}/favicon-32x32.png`, sizes: '32x32', type: 'image/png' },
      { url: `${prefix}/favicon-16x16.png`, sizes: '16x16', type: 'image/png' },
    ],
    apple: `${prefix}/apple-touch-icon.png`,
  },
  openGraph: {
    title: 'FiscalBR',
    description: 'Biblioteca Rust de alta performance para documentos fiscais brasileiros (NF-e / NFC-e)',
    images: [{ url: `${canonicalPrefix}/og-image.png`, width: 1200, height: 630 }],
    siteName: 'FiscalBR',
  },
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="pt-BR" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
