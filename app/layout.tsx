import type { Metadata } from "next";
import Header from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: "ContentBrew – System Doradczy | Coffeedesk",
  description:
    "Generuj treści postów i briefy graficzne dla Instagrama, Facebooka i LinkedIn na podstawie produktów Coffeedesk.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" className="h-full">
      <body className="flex min-h-full flex-col bg-white font-sans antialiased">
        <Header />
        {children}
      </body>
    </html>
  );
}
