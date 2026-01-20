import "./globals.css";
import Sidebar from "@/components/Sidebar";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        {/* GLOBAL MINI SIDEBAR */}
        <Sidebar />

        {/* PAGE CONTENT */}
        {children}
      </body>
    </html>
  );
}