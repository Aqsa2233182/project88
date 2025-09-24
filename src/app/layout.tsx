import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "AQSA MALIK WEB - Professional Web Solutions",
  description: "Professional and world-class solutions tailored to your business needs.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800">
        <Navbar />
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
