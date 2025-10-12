'use client';
import { ApolloProvider } from '@apollo/client/react';
import Head from 'next/head';
import client from '@/lib/apollo';
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <Head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#ff1b1c" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <body>
        <ApolloProvider client={client}>{children}</ApolloProvider>
      </body>
    </html>
  );
}