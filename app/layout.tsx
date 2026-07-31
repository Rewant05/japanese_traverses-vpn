import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Traverse VPN | Traverse the Web Without Boundaries",
  description: "Experience unmatched digital freedom, zero latency gaming, and quantum-resistant lattice encryption with Traverse VPN. Protect your data across 95+ countries with our high-speed 10Gbps Core Architecture.",
  keywords: "VPN, online privacy, cybersecurity, high-speed VPN, gaming VPN, quantum encryption, Traverse VPN, secure tunnel, WireGuard, zero logs",
  openGraph: {
    title: "Traverse VPN | Next-Gen Quantum Encrypted Network",
    description: "Military-grade encryption meets blazing-fast 10Gbps global speeds. Try the interactive shield simulation now.",
    type: "website",
    siteName: "Traverse VPN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
