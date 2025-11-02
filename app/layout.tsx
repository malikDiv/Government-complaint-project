// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "نظام شكاوي المواطنين",
  description: "تقديم الشكاوي المتعلقة بالكهرباء والماء والهاتف الأرضي",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        {/* شريط التنقل العلوي */}
        <header className="header">
          <div className="header-left">
            <button className="menu-btn">☰</button>
            <h1 className="header-title">Label</h1>
          </div>
          <button className="add-btn">+</button>
        </header>

        {/* محتوى الصفحة */}
        <main className="main-content">{children}</main>

        {/* تذييل الصفحة */}
        <footer className="footer">© 2025</footer>
      </body>
    </html>
  );
}
