import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sanjana More — Developer, AI Enthusiast, Creative Technologist",
  description:
    "Portfolio of Sanjana More, a third-year Computer Science Engineering (Data Science) student building web, AI and 3D interactive experiences.",
  keywords: [
    "Sanjana More",
    "developer portfolio",
    "AI",
    "data science",
    "Next.js",
    "React",
    "Three.js",
  ],
  authors: [{ name: "Sanjana More" }],
  openGraph: {
    title: "Sanjana More — Developer Portfolio",
    description:
      "Developer | AI Enthusiast | Creative Technologist. Building practical applications and 3D interactive experiences.",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}