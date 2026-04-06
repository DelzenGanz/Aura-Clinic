const serviceLinks = [
  'Facial & Peeling',
  'Laser Treatment',
  'Botox & Filler',
  'Perawatan Jerawat',
  'Tanam Benang',
  'Skincare Konsultasi',
]

const infoLinks = [
  { label: 'Tentang Kami', href: '#about' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Kontak', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="bg-brown-soft text-cream py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Logo & tagline */}
          <div>
            <h3 className="font-heading text-2xl font-semibold text-white mb-2">
              Aura Skin Clinic
            </h3>
            <p className="text-cream/60 text-sm italic">
              Reveal Your Natural Radiance
            </p>
          </div>

          {/* Layanan */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-cream/80 mb-4">
              Layanan
            </h4>
            <ul className="space-y-2">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <a href="#services" className="text-cream/60 text-sm hover:text-white transition-colors">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Informasi */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-cream/80 mb-4">
              Informasi
            </h4>
            <ul className="space-y-2">
              {infoLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-cream/60 text-sm hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Sosial Media */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-cream/80 mb-4">
              Sosial Media
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream/60 text-sm hover:text-white transition-colors"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <span className="text-cream/60 text-sm">
                  Instagram: @auraskin.semarang
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-cream/10 pt-8">
          <p className="text-cream/40 text-xs text-center mb-2">
            Seluruh treatment dilakukan oleh dokter berlisensi. Hasil dapat berbeda per individu.
          </p>
          <p className="text-cream/40 text-xs text-center">
            &copy; 2025 Aura Skin Clinic Semarang. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
