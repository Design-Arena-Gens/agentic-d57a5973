export const metadata = {
  title: 'LDAP Präsentation',
  description: 'LDAP - Lightweight Directory Access Protocol',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
