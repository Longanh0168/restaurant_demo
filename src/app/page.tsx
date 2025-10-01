// app/page.tsx — Lux Restaurant Landing (Dark Elegant Palette)
// Next.js (App Router) + TailwindCSS

import Image from "next/image";

// ===== Brand config (edit) =====
const BRAND = {
  name: "Nhà Hàng Của Bạn",
  tagline: "Điểm chạm tinh hoa ẩm thực Á Đông",
  phone: "+84 1900 0000",
  address: "123 Đường ABC, Quận 1, TP.HCM",
  hours: "10:00 - 22:30 (Hằng ngày)",
  fbMessenger: "https://m.me/yourpage",
  zalo: "https://zalo.me/yourid",
  mapEmbed: "https://www.google.com/maps/embed?...",
} as const;

// ===== Utilities =====
const isNonEmptyString = (v: unknown): v is string => typeof v === "string" && v.trim().length > 0;
const normalizePhone = (phone?: string) => (isNonEmptyString(phone) ? phone.replace(/\s+/g, "") : "");
const isHttpUrl = (url?: string) => {
  if (!isNonEmptyString(url)) return false;
  try {
    const u = new URL(url);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
};
const safeHttpHref = (url?: string) => (isHttpUrl(url) ? (url as string) : "#");

// Dev-only smoke tests
const __DEV__ = process.env.NODE_ENV !== "production";
if (__DEV__) {
  console.assert(normalizePhone("+84 1900 0000") === "+8419000000", "normalizePhone failed");
  console.assert(safeHttpHref("https://m.me/yourpage") === "https://m.me/yourpage", "safeHttpHref valid failed");
  console.assert(safeHttpHref("javascript:alert(1)") === "#", "safeHttpHref should block JS protocol");
}

// ===== Data =====
export type MenuItem = {
  id: string;
  name: string;
  category: string;
  description: string;
  price?: string;
  image: string;
};

const menuItems: MenuItem[] = [
  {
    id: "steak-gold",
    name: "Steak bò dát vàng",
    category: "Steak",
    description: "Bò nướng chuẩn vị, trình bày dát vàng tinh tế.",
    price: "1.290.000",
    image: "/menu/restaurant.jpg",
  },
  {
    id: "king-crab",
    name: "Cua hoàng đế hấp",
    category: "Hải sản",
    description: "Hải vị thượng hạng, tươi ngon.",
    price: "Theo thời giá",
    image: "/menu/restaurant.jpg",
  },
  {
    id: "goat-leg",
    name: "Đùi dê quay",
    category: "Đặc sản",
    description: "Da giòn, thịt mềm mọng, gia vị núi rừng.",
    price: "659.000",
    image: "/menu/restaurant.jpg",
  },
  {
    id: "hotpot",
    name: "Lẩu thập toàn",
    category: "Lẩu",
    description: "Thanh khiết, đậm đà cho bữa sum họp.",
    price: "499.000",
    image: "/menu/restaurant.jpg",
  },
  {
    id: "sashimi-5",
    name: "Sashimi set (5 pax)",
    category: "Sashimi",
    description: "Tươi chuẩn vị biển.",
    price: "1.199.000",
    image: "/menu/restaurant.jpg",
  },
  {
    id: "alaska-lobster",
    name: "Tôm hùm Alaska",
    category: "Hải sản",
    description: "Xóc tỏi ớt thơm lừng.",
    price: "Theo thời giá",
    image: "/menu/restaurant.jpg",
  },
];

const rooms = [
  { id: "hall", name: "Sảnh chính", image: "/rooms/restaurant.jpg" },
  { id: "svip2", name: "Phòng SVIP 2", image: "/rooms/restaurant.jpg" },
  { id: "svip3", name: "Phòng SVIP 3", image: "/rooms/restaurant.jpg" },
  { id: "vip5", name: "Phòng VIP 5", image: "/rooms/restaurant.jpg" },
] as const;

const events = [
  {
    id: "birthday-beer",
    title: "Sinh nhật bao nhiêu tuổi tặng bấy nhiêu bia",
    date: "Áp dụng quanh năm (trừ ngày lễ)",
    desc: "Ưu đãi mừng tuổi mới — đặt bàn trước để giữ chỗ.",
  },
  {
    id: "early-bird",
    title: "Early Bird: Đặt sớm bao nhiêu ngày, ưu đãi bấy nhiêu% (tối đa 30%)",
    date: "Thứ 2 - Thứ 5",
    desc: "Không áp dụng đồng thời nhiều CTKM và ngày đặc biệt.",
  },
] as const;

// ===== UI =====
function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-r from-stone-900 to-stone-800 text-yellow-50 shadow-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#" className="font-semibold tracking-wide text-xl">
          {BRAND.name}
        </a>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          {(
            [
              ["#about", "Về chúng tôi"],
              ["#menu", "Thực đơn"],
              ["#rooms", "Phòng/Không gian"],
              ["#events", "Ưu đãi"],
              ["#contact", "Liên hệ"],
            ] as const
          ).map(([href, label]) => (
            <a key={href} href={href} className="hover:text-yellow-400">
              {label}
            </a>
          ))}
        </nav>
        <a
          href={`tel:${normalizePhone(BRAND.phone)}`}
          className="inline-flex items-center rounded-full bg-yellow-700 px-5 py-2 text-sm font-medium shadow hover:bg-yellow-600"
        >
          ĐẶT BÀN — {isNonEmptyString(BRAND.phone) ? BRAND.phone : "Gọi quán"}
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="hero" className="relative h-[90vh] min-h-[520px] w-full">
      <Image src="/restaurant.jpg" alt="Hero" fill priority className="object-cover" />
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 h-full flex items-center">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl text-yellow-50">
            <p className="uppercase tracking-widest text-xs mb-3 text-yellow-400">
              {BRAND.tagline}
            </p>
            <h1 className="text-5xl font-bold leading-tight drop-shadow text-yellow-100">
              Điểm hẹn riêng tư - ẩm thực tinh tế
            </h1>
            <p className="mt-4 text-yellow-200">
              Không gian Indochine sang trọng, món ngon tuyển chọn, dịch vụ chu đáo cho mọi dịp đặc biệt của bạn.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`tel:${normalizePhone(BRAND.phone)}`}
                className="rounded-full bg-yellow-700 text-white px-6 py-3 text-sm font-medium shadow hover:bg-yellow-600"
              >
                Gọi đặt bàn
              </a>
              <a
                href={safeHttpHref(BRAND.fbMessenger)}
                className="rounded-full bg-stone-800 text-yellow-100 px-6 py-3 text-sm font-medium shadow hover:bg-stone-700"
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat Messenger
              </a>
              <a
                href={safeHttpHref(BRAND.zalo)}
                className="rounded-full border border-yellow-600 text-yellow-200 px-6 py-3 text-sm font-medium hover:bg-yellow-700/20"
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat Zalo
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="text-center mb-10">
      <h2 className="text-3xl font-semibold text-yellow-100">{title}</h2>
      {subtitle && <p className="mt-2 text-sm text-yellow-400">{subtitle}</p>}
    </div>
  );
}

function About() {
  return (
    <section id="about" className="py-16 bg-gradient-to-b from-stone-900 to-stone-800 text-yellow-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <SectionTitle
            title="Về chúng tôi"
            subtitle="Không gian riêng tư giữa lòng đô thị - phong cách Indochine sang trọng."
          />
          <p className="text-yellow-200 leading-relaxed">
            Chúng tôi mang đến trải nghiệm ẩm thực tinh tế với thực đơn Đông - Tây chắt lọc, dịch vụ tận tâm và hệ thống phòng riêng đa dạng cho tiếp khách, kỷ niệm, liên hoan.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-4 text-center">
            {(
              [
                ["8+", "Phòng riêng"],
                ["50+", "Món tuyển chọn"],
                ["4.8★", "Khách hàng đánh giá"],
              ] as const
            ).map(([num, label]) => (
              <div key={label} className="rounded-2xl bg-stone-800 p-4 shadow ring-1 ring-yellow-700">
                <p className="text-2xl font-bold text-yellow-100">{num}</p>
                <p className="text-xs text-yellow-400">{label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-lg ring-1 ring-yellow-700">
          <Image src="/restaurant.jpg" alt="About" fill className="object-cover" />
        </div>
      </div>
    </section>
  );
}

function MenuGrid() {
  return (
    <section id="menu" className="py-16 bg-stone-900 text-yellow-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Thực đơn nổi bật" subtitle="Thập phương mỹ vị - chọn lọc đặc sắc" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems.map((item) => (
            <article
              key={item.id}
              className="rounded-3xl border border-stone-700 bg-stone-800 overflow-hidden shadow hover:shadow-lg transition"
            >
              <div className="relative aspect-[4/3]">
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-yellow-100">{item.name}</h3>
                  {item.price && <span className="text-sm text-yellow-400">{item.price}đ</span>}
                </div>
                <p className="mt-1 text-xs uppercase tracking-wide text-yellow-500">{item.category}</p>
                <p className="mt-2 text-sm text-yellow-200">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function RoomsGallery() {
  return (
    <section id="rooms" className="py-16 bg-gradient-to-b from-stone-900 to-stone-800 text-yellow-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Không gian quán" subtitle="Các phòng riêng sang trọng cho nhiều nhu cầu" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {rooms.map((r) => (
            <figure key={r.id} className="rounded-3xl overflow-hidden border border-stone-700 bg-stone-800 shadow">
              <div className="relative aspect-[4/3]">
                <Image src={r.image} alt={r.name} fill className="object-cover" />
              </div>
              <figcaption className="p-3 text-center text-sm font-medium text-yellow-100">{r.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function EventsPromo() {
  return (
    <section id="events" className="py-16 bg-stone-900 text-yellow-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Sự kiện & Ưu đãi" subtitle="Đặt sớm - giữ chỗ - nhận ưu đãi hấp dẫn" />
        <div className="grid md:grid-cols-2 gap-6">
          {events.map((e) => (
            <div key={e.id} className="rounded-3xl bg-stone-800 p-6 shadow-md border border-stone-700">
              <h3 className="font-semibold text-lg text-yellow-100">{e.title}</h3>
              <p className="text-xs text-yellow-500 mt-1">{e.date}</p>
              <p className="text-sm text-yellow-200 mt-2">{e.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTAReservation() {
  return (
    <section className="py-16 bg-gradient-to-r from-stone-900 via-stone-800 to-stone-900 text-yellow-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <h3 className="text-3xl font-semibold">Đặt bàn ngay hôm nay</h3>
        <p className="mt-2 text-yellow-200 max-w-2xl">
          Liên hệ để được tư vấn phòng phù hợp & set menu theo ngân sách.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`tel:${normalizePhone(BRAND.phone)}`}
            className="rounded-full bg-yellow-700 px-6 py-3 text-sm font-medium shadow hover:bg-yellow-600"
          >
            Gọi {isNonEmptyString(BRAND.phone) ? BRAND.phone : "quán"}
          </a>
          <a
            href={safeHttpHref(BRAND.fbMessenger)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-yellow-600 text-yellow-200 px-6 py-3 text-sm font-medium hover:bg-yellow-700/20"
          >
            Nhắn Messenger
          </a>
          <a
            href={safeHttpHref(BRAND.zalo)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-yellow-600 text-yellow-200 px-6 py-3 text-sm font-medium hover:bg-yellow-700/20"
          >
            Nhắn Zalo
          </a>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const hasMap = isNonEmptyString(BRAND.mapEmbed);
  return (
    <section id="contact" className="py-16 bg-stone-900 text-yellow-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-start">
        <div>
          <SectionTitle title="Liên hệ & Giờ mở cửa" />
          <ul className="space-y-2">
            <li>
              <strong>Địa chỉ:</strong> {BRAND.address}
            </li>
            <li>
              <strong>Giờ mở cửa:</strong> {BRAND.hours}
            </li>
            <li>
              <strong>Điện thoại:</strong>{" "}
              <a className="underline" href={`tel:${normalizePhone(BRAND.phone)}`}>
                {isNonEmptyString(BRAND.phone) ? BRAND.phone : "(cập nhật)"}
              </a>
            </li>
          </ul>
          <div className="mt-6 flex gap-3">
            <a
              href={safeHttpHref(BRAND.fbMessenger)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-yellow-600 text-yellow-200 px-5 py-3 text-sm font-medium hover:bg-yellow-700/20"
            >
              Chat Messenger
            </a>
            <a
              href={safeHttpHref(BRAND.zalo)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-yellow-600 text-yellow-200 px-5 py-3 text-sm font-medium hover:bg-yellow-700/20"
            >
              Chat Zalo
            </a>
          </div>
        </div>
        <div className="rounded-3xl overflow-hidden border border-stone-700 shadow min-h-[360px]">
          {hasMap ? (
            <iframe
              src={safeHttpHref(BRAND.mapEmbed)}
              width="100%"
              height="100%"
              loading="lazy"
              className="min-h-[360px]"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          ) : (
            <div className="min-h-[360px] flex items-center justify-center text-sm text-yellow-200">
              Bản đồ sẽ hiển thị khi bạn cập nhật mã nhúng Google Maps.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-stone-800 py-8 text-center text-sm text-yellow-200 bg-stone-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-900">
      <Header />
      <Hero />
      <About />
      <MenuGrid />
      <RoomsGallery />
      <EventsPromo />
      <CTAReservation />
      <Contact />
      <Footer />
    </main>
  );
}
