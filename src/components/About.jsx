import { motion } from 'framer-motion'
import { ShieldCheck, Award, UserCheck, Lock } from 'lucide-react'

const advantages = [
  { icon: ShieldCheck, text: 'Pemeriksaan kulit gratis untuk pasien baru' },
  { icon: Award, text: 'Seluruh produk tersertifikasi BPOM' },
  { icon: UserCheck, text: 'Penanganan langsung oleh dokter, bukan beautician' },
  { icon: Lock, text: 'Privasi dan kenyamanan pasien dijaga sepenuhnya' },
]

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          {/* Section heading */}
          <div className="text-center mb-14">
            <div className="ornament-divider mb-4">
              <span className="w-2 h-2 rounded-full bg-blush inline-block" />
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-brown-soft">
              Tentang Aura Skin Clinic
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left — Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="text-text-muted leading-relaxed text-base sm:text-lg mb-8">
                Aura Skin Clinic hadir sejak 2016 sebagai klinik kecantikan medis
                terpercaya di Semarang. Kami percaya bahwa kecantikan sejati bukan
                tentang mengubah diri, melainkan merawat dan memperlihatkan keindahan
                alami yang sudah ada dalam diri Anda. Setiap treatment dirancang
                personal oleh dokter kami sesuai kondisi kulit masing-masing pasien.
              </p>

              <div className="space-y-4">
                {advantages.map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-start gap-3">
                    <div className="mt-0.5 w-8 h-8 rounded-full bg-blush/30 flex items-center justify-center shrink-0">
                      <Icon size={16} className="text-rose" />
                    </div>
                    <span className="text-text text-sm sm:text-base">{text}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right — Photo placeholder */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex justify-center"
            >
              <div className="relative">
                <div
                  className="w-64 h-80 sm:w-72 sm:h-96 rounded-[50%] overflow-hidden"
                  style={{
                    background:
                      'linear-gradient(160deg, #F2EBE1 0%, #E8C5B8 50%, #C9896F 100%)',
                  }}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" opacity="0.15">
                      <circle cx="40" cy="28" r="16" stroke="white" strokeWidth="1.5" />
                      <path d="M12 72C12 56 24 44 40 44C56 44 68 56 68 72" stroke="white" strokeWidth="1.5" />
                    </svg>
                  </div>
                </div>
                {/* Decorative elements */}
                <div className="absolute -bottom-4 -right-4 w-20 h-20 rounded-full bg-blush/20 -z-10" />
                <div className="absolute -top-3 -left-3 w-12 h-12 rounded-full border-2 border-blush/40 -z-10" />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
