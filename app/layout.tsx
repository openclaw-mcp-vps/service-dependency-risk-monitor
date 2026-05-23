import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Service Dependency Risk Monitor — Know When Your Stack Goes Down',
  description: 'Monitor AWS, Google Cloud, Stripe and more. Get alerted when multiple services in your stack fail simultaneously, with automatic failover suggestions.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="7cb79329-125a-4cb5-90b2-008f22d4fa3d"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
