import React from 'react';

export const metadata = {
  title: 'Vyhledávač Receptů',
  description: 'Moderní webová aplikace pro procházení, vyhledávání a přidávání receptů v Next.js.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="cs">
      <head>
        <meta charSet="UTF-8" />
        <link rel="icon" type="image/svg+xml" href="/vite.svg" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <script src="https://cdn.tailwindcss.com"></script>
      </head>
      <body className="bg-gray-50 text-gray-800 font-sans">
        <div className="min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
