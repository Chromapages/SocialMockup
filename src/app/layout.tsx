import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AdMockup Pro - Social Media Ad Preview',
  description: 'Create professional social media ad mockups for client approval',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
