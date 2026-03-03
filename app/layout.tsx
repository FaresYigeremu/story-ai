import type { Metadata } from "next";
import "./globals.css";
import Header from "../components/Header";


export const metadata: Metadata = {
  title: "Story Ai App",
  description: "A simple app to generate stories using AI agents.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <Header />
        {children}
        {/* <Toaster /> */}
      </body>
    </html>
  );
}
