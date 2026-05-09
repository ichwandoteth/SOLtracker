import type { Metadata } from 'next'
import { Space_Mono, DM_Sans, Geist } from 'next/font/google'
import './globals.css'
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-mono',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
})

export const metadata: Metadata = {
  title: 'KOL Swap Tracker',
  description: 'Track recent swap transactions for Solana KOL wallets',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cn(spaceMono.variable, dmSans.variable, "font-sans", geist.variable)}>
      <body className="font-sans">{children}</body>
    </html>
  )
}
