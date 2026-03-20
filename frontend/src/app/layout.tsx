import type { Metadata } from 'next'
import './globals.css'
import { AuthProvider } from '@/context/auth-context'
import { ToastProvider } from '@/context/toast-context'
import { NotificationCountProvider } from '@/context/notification-count-context'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'

export const metadata: Metadata = {
  title: 'Logist.kg',
  description: 'Грузовая логистическая платформа Logist.kg',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru">
      <body className="bg-white text-black">
        <AuthProvider>
          <ToastProvider>
            <NotificationCountProvider>
              <div className="flex min-h-screen flex-col">
                <Header />
                <div className="flex-1">{children}</div>
                <Footer />
              </div>
            </NotificationCountProvider>
          </ToastProvider>
        </AuthProvider>
      </body>
    </html>
  )
}