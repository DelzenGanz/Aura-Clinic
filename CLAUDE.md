# Claude Code Prompt — Aura Skin Clinic Demo Website

## Context
Ini adalah demo website untuk keperluan sales pitch ke klinik kecantikan di Semarang. Website ini dibuat oleh Synthesis Lab (studio web lokal Semarang) sebagai portofolio demo — bukan website klien sungguhan. Tujuannya: ditunjukkan saat cold approach ke calon klien supaya mereka bisa membayangkan hasil akhirnya secara konkret.

---

## Stack & Setup

- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS v4
- **Animasi**: Framer Motion
- **Form/Booking**: Tidak perlu backend — booking via WhatsApp redirect, form via Formspree atau mailto
- **Font**: Import dari Google Fonts via @import di CSS (pilih font yang elegant, bukan Inter/Roboto)
- **Icons**: Lucide React
- **Deploy target**: Vercel (single repo, tidak perlu backend)

---

## Brand & Visual Direction

**Nama klinik**: Aura Skin Clinic  
**Tagline**: *"Reveal Your Natural Radiance"*  
**Tone**: Hangat, trustworthy, feminine tapi profesional — seperti klinik premium lokal yang personal dan bisa dipercaya  

**Color palette** (gunakan CSS variables di Tailwind config atau `:root`):
```
--color-cream: #FAF6F1        /* background utama */
--color-cream-dark: #F2EBE1   /* background section alternatif */
--color-blush: #E8C5B8        /* pink hangat, accent utama */
--color-blush-deep: #C9896F   /* hover states, border accent */
--color-rose: #B06B55         /* CTA buttons, highlights */
--color-brown-soft: #7A4F3A   /* headings */
--color-text: #3D2B1F         /* body text */
--color-text-muted: #9A7B6B   /* muted text, labels */
--color-white: #FFFFFF
```

**Typography**:
- Display/heading: `Cormorant Garamond` (elegant serif, Google Fonts)
- Body: `DM Sans` (bersih, readable)
- Accent/label: `DM Sans` italic atau `Cormorant` italic

**Visual details**:
- Subtle grain texture overlay (CSS noise atau SVG filter) di hero section
- Soft rounded corners (border-radius besar, 16–24px untuk cards)
- Dividers menggunakan ornamen kecil (garis tipis + titik tengah) bukan garis biasa
- Foto placeholder: gunakan gradient dengan warna palette — jangan pakai image dari internet (bisa pecah/error). Gunakan div dengan gradient sebagai placeholder foto, atau SVG placeholder yang elegant
- Subtle pattern di beberapa background section (dot pattern atau wave pattern dengan opacity rendah)
- Hover animations yang lembut (scale 1.02, soft shadow)

---

## Sections — Urutan & Konten

### 1. Navbar
- Logo: "Aura Skin Clinic" dengan font Cormorant Garamond, ada ikon bunga/daun SVG kecil di sebelahnya
- Menu: Layanan, Dokter, Harga, Testimoni, Kontak
- CTA button kanan: "Konsultasi Gratis" → anchor ke section Contact
- Sticky navbar dengan blur backdrop saat scroll
- Mobile: hamburger menu dengan smooth slide-down

---

### 2. Hero Section
- Layout: split — kiri teks, kanan foto placeholder (gradient oval/rounded shape dengan warna blush)
- Headline besar: *"Kecantikan Alami,  
  Hasil yang Nyata."*  
  (font Cormorant Garamond, besar, weight 600)
- Subheadline: *"Perawatan kulit profesional oleh dokter spesialis berpengalaman di Semarang. Konsultasi gratis untuk semua pasien baru."*
- Dua CTA buttons:
  - Primary: "Buat Janji Sekarang" → WhatsApp link (`https://wa.me/6281234567890?text=Halo, saya ingin konsultasi di Aura Skin Clinic`)
  - Secondary ghost: "Lihat Layanan" → anchor ke #services
- Trust indicators di bawah CTA (inline, kecil):
  - ✓ Dokter Bersertifikat
  - ✓ Produk BPOM
  - ✓ 500+ Pasien Puas
- Floating badge/pill kecil di pojok foto: *"Konsultasi Gratis"*
- Animasi: stagger reveal saat load (Framer Motion)

---

### 3. Stats Bar
- Full-width band dengan background `--color-blush` tipis
- 4 stat items horizontal:
  - **8+ Tahun** Pengalaman
  - **1.200+** Pasien Ditangani
  - **15+** Jenis Treatment
  - **4.9★** Rating Google
- Font angka besar (Cormorant), label kecil (DM Sans)

---

### 4. About Section
- Heading: *"Tentang Aura Skin Clinic"*
- Dua kolom: kiri teks, kanan foto placeholder dokter (oval shape, gradient hangat)
- Teks: *"Aura Skin Clinic hadir sejak 2016 sebagai klinik kecantikan medis terpercaya di Semarang. Kami percaya bahwa kecantikan sejati bukan tentang mengubah diri, melainkan merawat dan memperlihatkan keindahan alami yang sudah ada dalam diri Anda. Setiap treatment dirancang personal oleh dokter kami sesuai kondisi kulit masing-masing pasien."*
- Bullet points keunggulan:
  - Pemeriksaan kulit gratis untuk pasien baru
  - Seluruh produk tersertifikasi BPOM
  - Penanganan langsung oleh dokter, bukan beautician
  - Privasi dan kenyamanan pasien dijaga sepenuhnya

---

### 5. Services Section
- Heading: *"Layanan Kami"*
- Grid 3 kolom (2 kolom di mobile), 6 service cards:
  1. **Facial & Peeling** — Membersihkan dan meremajakan kulit dari sel mati
  2. **Laser Treatment** — Mengatasi flek, bekas jerawat, dan pori-pori besar
  3. **Botox & Filler** — Peremajaan wajah non-bedah yang natural
  4. **Perawatan Jerawat** — Program khusus untuk kulit berjerawat dan beruntusan
  5. **Tanam Benang** — Lifting wajah tanpa operasi, hasil instan
  6. **Skincare Konsultasi** — Rekomendasi skincare personal sesuai jenis kulit
- Setiap card: ikon SVG sederhana (buat sendiri, jangan dari library), nama, deskripsi singkat, dan link "Selengkapnya →"
- Hover: card terangkat sedikit dengan soft shadow

---

### 6. Dokter Profile Section
- Heading: *"Tim Dokter Kami"*
- 2 dokter cards, layout horizontal:
  - **dr. Anastasia Putri, Sp.KK** — Spesialis Dermatologi & Venereologi. Lulusan FK Undip. Berpengalaman 10 tahun di bidang kulit dan estetika.
  - **dr. Rania Hartati** — Dokter Estetika Medis. Certified aesthetic practitioner. Spesialis perawatan anti-aging dan skin rejuvenation.
- Setiap card: foto placeholder (lingkaran gradient), nama, spesialisasi, deskripsi singkat, dan badge sertifikasi kecil
- Background section: `--color-cream-dark`

---

### 7. Before/After Section
- Heading: *"Hasil Nyata Pasien Kami"*
- 3 before/after items — karena tidak bisa pakai foto asli, gunakan UI kreatif:
  - Setiap item adalah card dengan dua panel (Before | After) menggunakan gradient placeholder berbeda (Before: lebih gelap/keabu-abuan, After: lebih cerah/glowing dengan warna blush)
  - Label "Sebelum" dan "Sesudah" dengan tipografi kecil
  - Caption treatment di bawah: misal "Laser Treatment — 4 sesi"
- Keterangan kecil di bawah section: *"*Foto merupakan ilustrasi. Hasil aktual dapat berbeda per individu."*

---

### 8. Pricing Section
- Heading: *"Investasi untuk Kulitmu"*
- 3 pricing cards:

  **Konsultasi**
  - Rp 150.000
  - Termasuk: pemeriksaan kulit, rekomendasi treatment, resep skincare
  - CTA: "Booking Sekarang"

  **Paket Perawatan Dasar** ⭐ Paling Populer
  - Rp 500.000 / sesi
  - Termasuk: 1x facial premium, 1x konsultasi dokter, take-home skincare kit
  - CTA: "Booking Sekarang"

  **Paket Premium**
  - Mulai Rp 1.500.000
  - Termasuk: laser treatment, filler/botox (sesuai kebutuhan), follow-up 1 bulan
  - CTA: "Konsultasi Dulu"

- Card tengah (Paling Populer) diberi highlight dengan border rose dan badge
- Semua CTA → WhatsApp redirect dengan pesan pre-filled sesuai paket

---

### 9. Testimonials Section
- Heading: *"Apa Kata Pasien Kami"*
- 3 testimonial cards dalam grid:
  - **Sari W., 28 tahun** — ★★★★★ — *"Sudah 3 bulan treatment laser di sini, hasilnya luar biasa. Bekas jerawat saya hampir hilang semua. Dokternya ramah dan sabar menjelaskan."*
  - **Melissa R., 35 tahun** — ★★★★★ — *"Klinik yang bersih, dokter yang profesional. Saya puas dengan hasil filler-nya, natural banget nggak keliatan otak-atik. Recommended!"*
  - **Dewi A., 42 tahun** — ★★★★★ — *"Akhirnya nemu klinik yang jujur dan nggak oversell treatment. Program jerawat saya berhasil dalam 2 bulan. Terima kasih Aura!"*
- Avatar placeholder: inisial di lingkaran berwarna blush
- Background: putih dengan subtle dot pattern

---

### 10. FAQ Section
- Heading: *"Pertanyaan Umum"*
- Accordion/collapsible, 5 FAQ:
  1. Apakah konsultasi pertama dikenakan biaya? → Tidak, konsultasi pertama gratis untuk semua pasien baru.
  2. Berapa lama hasil treatment terlihat? → Tergantung jenis treatment. Laser biasanya 2–4 sesi, filler instan terlihat.
  3. Apakah treatment aman untuk kulit sensitif? → Ya, semua treatment disesuaikan dengan kondisi kulit pasien.
  4. Bagaimana cara membuat janji? → Bisa via WhatsApp, Instagram DM, atau langsung datang ke klinik.
  5. Apakah ada jaminan hasil? → Kami memberikan evaluasi berkala. Jika hasil tidak sesuai, dokter akan merevisi rencana treatment.
- Smooth open/close animation (Framer Motion `AnimatePresence`)

---

### 11. Contact / Booking Section
- Heading: *"Hubungi Kami"*
- Dua kolom: kiri info, kanan form
- Info kiri:
  - Alamat: Jl. Setiabudi No. 45, Banyumanik, Semarang
  - Jam buka: Senin–Sabtu 09.00–19.00, Minggu 10.00–16.00
  - WhatsApp: +62 812-3456-7890
  - Instagram: @auraskin.semarang
  - Google Maps embed placeholder (div kosong dengan border, label "Google Maps")
- Form kanan (submit via mailto atau Formspree placeholder):
  - Nama lengkap
  - Nomor WhatsApp
  - Jenis treatment yang diminati (select dropdown dengan semua service)
  - Pesan/pertanyaan (textarea)
  - Submit button: "Kirim & Konsultasi"
- Di bawah form: tombol besar WhatsApp dengan ikon: "Atau langsung chat WhatsApp →"

---

### 12. Footer
- Logo + tagline kecil
- 3 kolom link: Layanan, Informasi (About, FAQ, Kontak), Sosial Media
- Disclaimer kecil: *"Seluruh treatment dilakukan oleh dokter berlisensi. Hasil dapat berbeda per individu."*
- Copyright: *"© 2025 Aura Skin Clinic Semarang. All rights reserved."*
- Warna footer: `--color-brown-soft` background, teks cream

---

## Komponen Tambahan

**WhatsApp Floating Button**:
- Fixed di pojok kanan bawah, selalu visible
- Ikon WhatsApp (SVG hijau) dalam lingkaran
- Pulse animation halus
- Link ke: `https://wa.me/6281234567890`

**Scroll Progress Indicator**:
- Thin bar di top page yang mengisi saat scroll (warna rose)

**Smooth Scroll**:
- Semua anchor link pakai smooth scroll behavior

---

## Catatan Teknis

- Semua teks/konten adalah dummy content — tidak ada data klien nyata
- Tidak ada backend — semua interaksi ke WhatsApp atau mailto
- Mobile-first responsive: breakpoints sm, md, lg
- Tidak perlu CMS
- Pastikan Lighthouse performance score > 85
- Tidak perlu halaman tambahan — single page (SPA)
- Tidak ada gambar external — semua placeholder adalah div/gradient/SVG buatan sendiri supaya tidak ada broken image
- Gunakan `framer-motion` untuk: navbar scroll effect, hero stagger reveal, card hover, FAQ accordion, section fade-in saat scroll (whileInView)

---

## File Structure yang Diharapkan

```
src/
  components/
    Navbar.jsx
    Hero.jsx
    StatsBar.jsx
    About.jsx
    Services.jsx
    DoctorProfile.jsx
    BeforeAfter.jsx
    Pricing.jsx
    Testimonials.jsx
    FAQ.jsx
    Contact.jsx
    Footer.jsx
    WhatsAppButton.jsx
  App.jsx
  index.css
  main.jsx
```

---

## Output yang Diharapkan

Website satu halaman yang ketika dibuka terasa seperti website klinik kecantikan premium Semarang yang sungguhan — bukan template. Seseorang yang melihatnya harus langsung bisa membayangkan klinik mereka memiliki website seperti ini.
