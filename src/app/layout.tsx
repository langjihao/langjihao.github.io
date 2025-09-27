import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: '郎吉豪 - AI全栈开发者',
  description: '天津师范大学智能科学与技术硕士，专注于深度学习、AI全栈开发和医学多模态研究',
  keywords: ['郎吉豪', 'AI开发', '深度学习', 'Python', 'Next.js', '大模型', 'RAG'],
  authors: [{ name: '郎吉豪' }],
  creator: '郎吉豪',
  openGraph: {
    title: '郎吉豪 - AI全栈开发者',
    description: '专注于深度学习、AI全栈开发和医学多模态研究',
    url: 'https://langjihao.github.io',
    siteName: '郎吉豪的个人网站',
    locale: 'zh_CN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '郎吉豪 - AI全栈开发者',
    description: '专注于深度学习、AI全栈开发和医学多模态研究',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className={inter.className}>{children}</body>
    </html>
  )
}