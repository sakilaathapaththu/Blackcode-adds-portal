import { Inter } from "next/font/google";
import { AuthProvider } from "@/features/auth/auth-context";
import AppShell from "@/components/layout/app-shell";
import { Toaster } from "@/components/ui/sonner";
import { jsonLd } from "@/config/seo";
import "./globals.css";

export { metadata } from "@/config/seo";
export const viewport = { themeColor: "#ffffff" };

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} antialiased`}
      // browser extensions (e.g. QuillBot) add attributes here before React loads
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AuthProvider>
          <AppShell>{children}</AppShell>
        </AuthProvider>
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
