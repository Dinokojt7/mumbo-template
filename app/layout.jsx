import "./globals.css"

export const metadata = {
  title: "Mumbo Template Gallery",
  description: "12 business website templates across 6 industries",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
