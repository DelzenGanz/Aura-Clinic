import { motion } from 'framer-motion'

const testimonials = [
  {
    name: 'Sari W.',
    age: '28 tahun',
    initials: 'SW',
    text: 'Sudah 3 bulan treatment laser di sini, hasilnya luar biasa. Bekas jerawat saya hampir hilang semua. Dokternya ramah dan sabar menjelaskan.',
  },
  {
    name: 'Melissa R.',
    age: '35 tahun',
    initials: 'MR',
    text: 'Klinik yang bersih, dokter yang profesional. Saya puas dengan hasil filler-nya, natural banget nggak keliatan otak-atik. Recommended!',
  },
  {
    name: 'Dewi A.',
    age: '42 tahun',
    initials: 'DA',
    text: 'Akhirnya nemu klinik yang jujur dan nggak oversell treatment. Program jerawat saya berhasil dalam 2 bulan. Terima kasih Aura!',
  },
]

function Stars() {
  return (
    <div className="flex gap-0.5 text-rose">
      {[...Array(5)].map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <path d="M8 1l2.2 4.5 5 .7-3.6 3.5.8 5L8 12.4 3.6 14.7l.8-5L.8 6.2l5-.7L8 1z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-20 sm:py-28 bg-white">
      {/* Subtle dot pattern */}
      <div className="absolute inset-0 dot-pattern opacity-30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="text-center mb-14">
          <div className="ornament-divider mb-4">
            <span className="w-2 h-2 rounded-full bg-blush inline-block" />
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-brown-soft">
            Apa Kata Pasien Kami
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-cream rounded-2xl p-6 sm:p-8"
            >
              <Stars />
              <p className="text-text-muted text-sm leading-relaxed mt-4 mb-6 italic">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blush/40 flex items-center justify-center">
                  <span className="text-xs font-semibold text-brown-soft">
                    {t.initials}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-brown-soft">{t.name}</p>
                  <p className="text-xs text-text-muted">{t.age}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
