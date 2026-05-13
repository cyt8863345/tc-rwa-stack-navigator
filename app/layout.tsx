import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'TC-RWA Stack Navigator — Compare Every RWA Protocol',
  description: 'The fastest way to compare, filter, and understand every major RWA protocol stack. Tokenization layer, compliance, yield, chains, and access — all in one place.',
  keywords: ['RWA', 'real world assets', 'DeFi', 'tokenization', 'Ondo', 'Maple', 'Centrifuge'],
  openGraph: {
    title: 'TC-RWA Stack Navigator',
    description: 'Compare every major RWA protocol stack',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <nav className="border-b border-gray-800 bg-gray-950 px-6 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xl">🏗️</span>
              <span className="font-semibold text-white">RWA Stack Navigator</span>
              <span className="text-xs bg-blue-900 text-blue-300 px-2 py-0.5 rounded-full">Beta</span>
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <a href="/compare" className="hover:text-white transition-colors">Compare</a>
              <a href="/stack-builder" className="hover:text-white transition-colors">Stack Builder</a>
              <a href="#pricing" className="bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-500 transition-colors">
                Get Pro
              </a>
            </div>
          </div>
        </nav>
        {children}
        <footer className="border-t border-gray-800 bg-gray-950 mt-20 px-6 py-8">
          <div className="max-w-7xl mx-auto text-center text-gray-500 text-sm">
            <p>TC-RWA Stack Navigator · Data updated weekly · Not financial advice</p>
            <p className="mt-1">Built by <a href="https://github.com/cyt8863345" className="hover:text-gray-300">YT</a> · Powered by DeFiLlama + Perplexity</p>
          </div>
        </footer>
      </body>
    </html>
  )
}
