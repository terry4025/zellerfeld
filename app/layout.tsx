import { Inter } from 'next/font/google'
import './globals.css'
import type { Metadata } from 'next'
import { InitialLoader } from '@/components/initial-loader'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
})

export const metadata: Metadata = {
  title: 'Zellerfeld Clone',
  description: 'Zellerfeld website clone featuring 3D printed shoes.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className="font-sans antialiased text-black bg-[#E6E6E6]" suppressHydrationWarning>
        <InitialLoader />
        {children}
      </body>
    </html>
  )
}
