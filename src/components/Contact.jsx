import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Clock, Phone, AtSign } from 'lucide-react'

const contactInfo = [
  {
    icon: MapPin,
    label: 'Alamat',
    value: 'Jl. Setiabudi No. 45, Banyumanik, Semarang',
  },
  {
    icon: Clock,
    label: 'Jam Buka',
    value: 'Senin–Sabtu 09.00–19.00, Minggu 10.00–16.00',
  },
  {
    icon: Phone,
    label: 'WhatsApp',
    value: '+62 812-3456-7890',
  },
  {
    icon: AtSign,
    label: 'Instagram',
    value: '@auraskin.semarang',
  },
]

const services = [
  'Facial & Peeling',
  'Laser Treatment',
  'Botox & Filler',
  'Perawatan Jerawat',
  'Tanam Benang',
  'Skincare Konsultasi',
]

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: '',
    message: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    const mailtoLink = `mailto:info@auraskin.id?subject=Konsultasi%20-%20${encodeURIComponent(form.name)}&body=${encodeURIComponent(
      `Nama: ${form.name}\nWhatsApp: ${form.phone}\nTreatment: ${form.service}\nPesan: ${form.message}`
    )}`
    window.location.href = mailtoLink
  }

  return (
    <section id="contact" className="py-20 sm:py-28 bg-cream-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="text-center mb-14">
          <div className="ornament-divider mb-4">
            <span className="w-2 h-2 rounded-full bg-blush inline-block" />
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-brown-soft">
            Hubungi Kami
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left — Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-6 mb-8">
              {contactInfo.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-blush/30 flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-rose" />
                  </div>
                  <div>
                    <p className="text-xs text-text-muted uppercase tracking-wide mb-0.5">
                      {label}
                    </p>
                    <p className="text-sm text-text">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Google Maps placeholder */}
            <div className="w-full h-48 rounded-2xl border-2 border-dashed border-blush/40 flex items-center justify-center bg-white/50">
              <span className="text-text-muted text-sm">Google Maps</span>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs text-text-muted uppercase tracking-wide mb-1.5">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-blush/30 text-sm focus:outline-none focus:border-rose transition-colors"
                  placeholder="Masukkan nama Anda"
                />
              </div>

              <div>
                <label className="block text-xs text-text-muted uppercase tracking-wide mb-1.5">
                  Nomor WhatsApp
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-blush/30 text-sm focus:outline-none focus:border-rose transition-colors"
                  placeholder="08xx-xxxx-xxxx"
                />
              </div>

              <div>
                <label className="block text-xs text-text-muted uppercase tracking-wide mb-1.5">
                  Jenis Treatment
                </label>
                <select
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-blush/30 text-sm focus:outline-none focus:border-rose transition-colors appearance-none"
                >
                  <option value="">Pilih treatment</option>
                  {services.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs text-text-muted uppercase tracking-wide mb-1.5">
                  Pesan / Pertanyaan
                </label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-blush/30 text-sm focus:outline-none focus:border-rose transition-colors resize-none"
                  placeholder="Tulis pesan Anda di sini..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-rose text-white py-3.5 rounded-full text-sm font-medium hover:bg-blush-deep transition-colors duration-200"
              >
                Kirim & Konsultasi
              </button>
            </form>

            {/* WhatsApp direct */}
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center justify-center gap-2 w-full py-3.5 rounded-full border border-green-500 text-green-600 text-sm font-medium hover:bg-green-50 transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Atau langsung chat WhatsApp →
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
