import type { Metadata } from "next";
import { Toaster } from 'sonner';
import '@/styles/globals.css';


export const metadata: Metadata = {
  title: "KudiChat",
  description: "Money talks, but does it make sense?",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased`}
      >
        {children}
        <Toaster position="top-center" richColors closeButton />
      </body>
    </html>
  );
}
