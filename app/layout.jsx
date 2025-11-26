export const metadata = {
  title: "Financial Advisory Website",
  description: "Tailored solutions for retirement planning, investment management, taxes, and estate strategies."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body style={{ margin: 0, padding: 0, fontFamily: 'Inter, Arial', background: '#0f172a', color: '#f1f5f9' }}>
        {children}
      </body>
    </html>
  );
}
