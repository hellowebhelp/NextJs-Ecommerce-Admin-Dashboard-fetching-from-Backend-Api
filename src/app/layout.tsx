import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/src/components/Sidebar";

export const metadata: Metadata = {
  title: "ShopHub - E-Commerce Dashboard",
  description: "Modern e-commerce dashboard built with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <div className="flex h-screen">
          <Sidebar />
          <div className="flex-1 flex flex-col overflow-hidden">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
