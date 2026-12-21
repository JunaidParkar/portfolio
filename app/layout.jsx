import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  // metadataBase: new URL(
  //   process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  // ),
  title: "Junaid Parkar - Portfolio",
  description:
    "Created by precision, crafted with care. Explore the portfolio of Junaid Parkar, a passionate developer and designer.",
  // openGraph: {
  //   title: "Junaid Parkar",
  //   description:
  //     "Created by precision, crafted with care. Explore the portfolio of Junaid Parkar, a passionate developer and designer.",
  //   images: ["/icon.jpeg"],
  //   url: "https://yoursite.com",
  //   type: "website",
  // },
  icons: {
    icon: "/icon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-full flex flex-col scrollbar-enhance">
        {children}
      </body>
    </html>
  );
}
