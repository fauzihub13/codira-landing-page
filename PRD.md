# Codira Frontend Requirements

## 1. Informasi Umum
- Nama brand: **Codira**
- Lini bisnis: Jasa coding & software development
  - Website development
  - Mobile app development
  - Data scraping
  - Automation

## 2. Tech Stack
- Framework: **Next.js (latest version)**
- Mode: **Single Page Application (SPA)**
- Konten statis: disimpan terpusat di file **JSON** agar mudah diubah sewaktu-waktu
- Styling: **TailwindCSS** dikombinasikan dengan **Shadcn/UI kit** untuk konsistensi desain
- Icon: gunakan file **SVG** agar scalable dan ringan

## 3. Best Practices
- Gunakan **struktur folder modular**:
  - `components/` → reusable UI components
  - `pages/` → routing SPA
  - `data/` → file JSON untuk konten statis
  - `styles/` → konfigurasi Tailwind & custom CSS
- Terapkan **reusable components** untuk header, footer, card, button, modal, dll.
- Pisahkan **logic & UI** agar maintainable.
- Gunakan **Next.js dynamic import** untuk optimasi performa.

## 4. Struktur Halaman
- **Header**
  - Logo Codira
  - Navigasi: Home, Layanan, Portfolio, Kontak
- **Hero Section**
  - Judul besar: "Solusi Coding & Software untuk Bisnis Anda"
  - Subjudul singkat
  - CTA button: "Konsultasi Gratis"
- **Layanan Section**
  - Grid 4 kolom: Website, Mobile, Scraping, Automation
  - Setiap kartu berisi ikon SVG, deskripsi singkat, dan tombol "Pelajari"
- **Portfolio Section**
  - Showcase project (ambil data dari JSON)
- **Testimoni Section**
  - Slider testimoni klien
- **Footer**
  - Informasi kontak
  - Alamat
  - Link sosial media

## 5. Style Guide
- Warna utama: **Biru muda (#ADD8E6)**
- Warna sekunder: Putih
- Font: Sans-serif modern (Inter atau Poppins)
- Layout: Responsif (mobile & desktop)
- Komponen: Card dengan border-radius lembut, shadow ringan
- Animasi: gunakan **Framer Motion** atau Tailwind transition untuk animasi smooth pada tiap elemen (misalnya fade-in, slide-up, hover effect)
- Page transition: animasi ketika pindah halaman (misalnya fade atau slide)

## 6. Konten JSON
File `content.json` berisi:
- **services**: title, description, icon
- **portfolio**: title, image, link
- **testimonials**: name, role, feedback
- **contact**: email, phone, address, social links

## 7. Catatan Tambahan
- Optimasi SEO dasar (meta tags, title, description)
- Gunakan Next.js Image component untuk optimasi gambar
- Routing SPA dengan Next.js Router
- Tambahkan animasi pada setiap elemen untuk meningkatkan UX
