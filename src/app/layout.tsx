import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SmoothScroll } from "@/components/smooth-scroll";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const BASE_URL = "https://softvarse.in";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Softvarse Solutions | Custom Software & Web Development Company",
    template: "%s | Softvarse Solutions",
  },
  description:
    "Softvarse Solutions builds custom software, SaaS platforms, CRM, ERP, React & Next.js web apps, mobile apps, and AI automations for India and global clients.",
  authors: [{ name: "Softvarse Solutions", url: BASE_URL }],
  creator: "Softvarse Solutions",
  publisher: "Softvarse Solutions",
  category: "Technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: BASE_URL,
    languages: {
      "en-IN": BASE_URL,
      en: BASE_URL,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: BASE_URL,
    title: "Softvarse Solutions | Custom Software & Web Development Company",
    description:
      "Custom software, SaaS platforms, CRM, ERP, React & Next.js web apps, mobile apps, and AI automations built for startups and enterprises in India and worldwide.",
    siteName: "Softvarse Solutions",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Softvarse Solutions — Custom Software & Web Development Company in Indore, India",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@softvarse",
    title: "Softvarse Solutions | Custom Software & Web Development Company",
    description:
      "Custom software, SaaS platforms, CRM, ERP, React & Next.js web apps, mobile apps & AI automations. Free consultation.",
    creator: "@softvarse",
    images: ["/images/og-image.jpg"],
  },
  verification: {
    google: "6238d3f1f59d237a",
  },
  icons: {
    icon: [{ url: "/images/logo-icon.png", type: "image/png" }],
    shortcut: "/images/logo-icon.png",
    apple: "/images/logo-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${poppins.variable} font-sans min-h-screen flex flex-col antialiased bg-background text-foreground overflow-x-clip w-full max-w-full`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-[#0046d5] focus:text-white focus:font-bold focus:shadow-lg focus:outline-none"
        >
          Skip to main content
        </a>
        {/* Google tag (gtag.js) — lazyOnload keeps analytics off the critical LCP path */}
        <Script
          strategy="lazyOnload"
          src="https://www.googletagmanager.com/gtag/js?id=G-W432YZFY0P"
        />
        <Script
          id="google-analytics"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-W432YZFY0P');
            `,
          }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <SmoothScroll />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
