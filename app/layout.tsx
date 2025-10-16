import "../styles/globals.css";
import type { Metadata } from "next";
import { ThemeProvider } from "@/components/core/theme-provider";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "ChainShield - Security Dashboard",
  description: "Monitor and secure your smart contracts with real-time analytics",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ThemeProvider>
          {children}
          <Toaster position="top-right" />
        </ThemeProvider>
      </body>
    </html>
  );
}
