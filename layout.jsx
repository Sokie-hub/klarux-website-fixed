export const metadata = {
  title: 'Klarux: Smart Personal Finance & Budgeting App',
  description: 'Your ultimate financial operating system. Automatically track income and expenses with the 50/30/20 budgeting framework. Take control of your financial life today.',
  keywords: 'personal finance, budgeting app, expense tracker, 50/30/20 budget, financial planning, money management',
  openGraph: {
    title: 'Klarux: Smart Personal Finance & Budgeting App',
    description: 'Take control of your financial life with Klarux - your ultimate financial operating system.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
