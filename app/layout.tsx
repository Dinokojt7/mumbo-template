import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Mumbo Template System",
  description: "Business website templates for 6 industries",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
