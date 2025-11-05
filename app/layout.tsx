import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Real Estate Instagram Bundle - 200 Canva Templates',
  description: 'Professional real estate Instagram templates bundle. 200 easy-to-edit Canva templates to boost your social media presence.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
