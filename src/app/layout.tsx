import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "../index.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://houseofdarmoji.com"),
  title: "House of Darmoji — Technology-First Venture Studio",
  description:
    "A technology-first venture studio building and validating 25 business models through rapid execution, real market testing, and disciplined learning.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "House of Darmoji",
    description:
      "Building and validating technology-driven ventures. From Hyderabad to the world.",
    url: "/",
    siteName: "House of Darmoji",
    type: "website",
    images: [{ url: "/logo-full.png", alt: "House of Darmoji" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "House of Darmoji",
    images: ["/logo-full.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
