import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
}

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const trustItems = [
  'Dokter Bersertifikat',
  'Produk BPOM',
  '500+ Pasien Puas',
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden grain-overlay pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — Text */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="text-center lg:text-left"
          >
            <motion.h1
              variants={item}
              className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold text-brown-soft leading-tight"
            >
              Kecantikan Alami,
              <br />
              <span className="text-rose">Hasil yang Nyata.</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 text-text-muted text-base sm:text-lg max-w-lg mx-auto lg:mx-0 leading-relaxed"
            >
              Perawatan kulit profesional oleh dokter spesialis berpengalaman di
              Semarang. Konsultasi gratis untuk semua pasien baru.
            </motion.p>

            <motion.div
              variants={item}
              className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <a
                href="https://wa.me/6281234567890?text=Halo%2C%20saya%20ingin%20konsultasi%20di%20Aura%20Skin%20Clinic"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-rose text-white px-8 py-3.5 rounded-full text-sm font-medium hover:bg-blush-deep transition-all duration-200 hover:shadow-lg"
              >
                Buat Janji Sekarang
              </a>
              <a
                href="#services"
                className="border border-blush-deep text-blush-deep px-8 py-3.5 rounded-full text-sm font-medium hover:bg-blush-deep hover:text-white transition-all duration-200"
              >
                Lihat Layanan
              </a>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-8 flex flex-wrap gap-4 sm:gap-6 justify-center lg:justify-start"
            >
              {trustItems.map((text) => (
                <span
                  key={text}
                  className="flex items-center gap-1.5 text-text-muted text-xs sm:text-sm"
                >
                  <CheckCircle size={16} className="text-rose" />
                  {text}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — Placeholder Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-72 h-80 sm:w-80 sm:h-96 lg:w-96 lg:h-[28rem]">
              {/* Main shape */}
              <div
                className="absolute inset-0 rounded-[3rem] overflow-hidden"
                style={{
                  background:
                    'linear-gradient(135deg, #E8C5B8 0%, #C9896F 40%, #B06B55 100%)',
                }}
              >
                {/* Inner decorative elements */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-1/2"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(250,246,241,0.3), transparent)',
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg
                    width="120"
                    height="120"
                    viewBox="0 0 120 120"
                    fill="none"
                    opacity="0.2"
                  >
                    <circle cx="60" cy="60" r="50" stroke="white" strokeWidth="1" />
                    <circle cx="60" cy="60" r="35" stroke="white" strokeWidth="1" />
                    <path
                      d="M60 10C60 10 70 30 70 60C70 90 60 110 60 110C60 110 50 90 50 60C50 30 60 10 60 10Z"
                      stroke="white"
                      strokeWidth="1"
                    />
                  </svg>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="absolute -top-3 -right-3 sm:top-4 sm:-right-4 bg-white shadow-lg rounded-full px-4 py-2"
              >
                <span className="text-rose text-xs font-medium">
                  Konsultasi Gratis
                </span>
              </motion.div>

              {/* Decorative circle */}
              <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full bg-blush/30 -z-10" />
              <div className="absolute -top-4 -right-8 w-16 h-16 rounded-full bg-cream-dark/60 -z-10" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
