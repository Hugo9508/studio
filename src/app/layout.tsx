import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { SidebarProvider } from "@/components/ui/sidebar";
import { N8nProvider } from "@/hooks/use-n8n";
import { FirebaseClientProvider } from "@/firebase/client-provider";
import { FirebaseAuth } from "@/firebase/auth/provider";

export const metadata: Metadata = {
  title: "Simplit ERP",
  description: "Gestão Sem Ruído para PMEs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Space+Grotesk:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <FirebaseClientProvider>
          <FirebaseAuth>
            <N8nProvider>
                <SidebarProvider>
                {children}
                </SidebarProvider>
                <Toaster />
            </N8nProvider>
          </FirebaseAuth>
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
