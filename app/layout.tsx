import type { Metadata } from 'next'
import './globals.css'
import dynamic from 'next/dynamic'

// Import dynamique du composant ChatBox pour éviter les erreurs de rendu côté serveur
const ChatBox = dynamic(() => import('@/components/ChatBox/ChatBox'), {
  ssr: false,
})

export const metadata: Metadata = {
  title: 'GazNika - Solutions Écologiques',
  description: 'GazNika propose des solutions écologiques innovantes pour un avenir durable',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>
        {children}
        <ChatBox />
      </body>
    </html>
  )
}
