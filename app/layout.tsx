import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import Navbar from "@/components/Navbar";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <StoreProvider>
          <Navbar />
          <main className="max-w-6xl mx-auto p-6">{children}</main>
        </StoreProvider>
      </body>
    </html>
  );
}