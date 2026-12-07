import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "مقارنة الأنظمة | نسخة تجريبية", description: "عرض تدريبي لمقارنة الأنظمة المحاسبية وإدارة المشاريع باستخدام بيانات افتراضية", icons: {icon:"/favicon.svg"} };
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="ar" dir="rtl"><body>{children}</body></html>}
