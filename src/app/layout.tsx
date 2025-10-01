// app/layout.tsx
import type { Metadata } from "next";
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

// ====== EDIT ME: thông tin SEO cơ bản ======
const SITE = {
  name: "Nhà Hàng Của Bạn",
  slogan: "Điểm chạm tinh hoa ẩm thực Á Đông",
  description:
    "Không gian Indochine sang trọng, món ngon tuyển chọn, dịch vụ chu đáo cho mọi dịp đặc biệt.",
  url: "https://your-domain.com", // domain production
  ogImage: "https://your-domain.com/og-cover.jpg", // 1200x630
  locale: "vi_VN",
  phone: "+84 1900 0000",
  address: "123 Đường ABC, Quận 1, TP.HCM",
  openingHours: "Mo-Su 10:00-22:30", // dùng dấu '-' chuẩn ASCII
  priceRange: "$$",
  cuisines: ["Asian", "Vietnamese"],
  sameAs: [
    "https://www.facebook.com/yourpage",
    "https://www.instagram.com/yourpage",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.slogan}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    type: "website",
    locale: SITE.locale,
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.slogan}`,
    description: SITE.description,
    images: [
      {
        url: SITE.ogImage,
        width: 1200,
        height: 630,
        alt: `${SITE.name} cover`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.slogan}`,
    description: SITE.description,
    images: [SITE.ogImage],
  },
  alternates: {
    canonical: SITE.url,
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  category: "restaurant",
};

// (Tùy chọn) viewport:
export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // JSON-LD: Restaurant
  const restaurantJsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: SITE.name,
    description: SITE.description,
    url: SITE.url,
    telephone: SITE.phone,
    priceRange: SITE.priceRange,
    servesCuisine: SITE.cuisines,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address, // có thể tách thành street/city nếu muốn chi tiết hơn
      addressLocality: "TP.HCM",
      addressRegion: "Hồ Chí Minh",
      addressCountry: "VN",
    },
    openingHours: [SITE.openingHours], // ex: "Mo-Su 10:00-22:30"
    sameAs: SITE.sameAs,
    image: [SITE.ogImage],
  };

  return (
    <html lang="vi">
      <head>
        {/* Schema JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
