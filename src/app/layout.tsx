
import type { Metadata } from "next";
import "./globals.css";
import { WalletProvider } from "@/components/wallet-provider";

export const metadata: Metadata = {
  title: "Witty — Every sale becomes credit",
  description:
    "Record every sale, build your business history and unlock working capital with Witty.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta
          name="gnoconnect:rpc"
          content={
            process.env.NEXT_PUBLIC_GNO_RPC ||
            "https://rpc.onyx.testnets.gno.land:443"
          }
        />

        <meta
          name="gnoconnect:chainid"
          content={process.env.NEXT_PUBLIC_GNO_CHAIN_ID || "onyx-1"}
        />

        <meta name="gnoconnect:txdomains" content="auto" />
      </head>

      <body className="antialiased">
        <WalletProvider>{children}</WalletProvider>
      </body>
    </html>
  );
}
