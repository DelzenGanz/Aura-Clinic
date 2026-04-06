import { motion } from 'framer-motion'

const items = [
  { treatment: 'Laser Treatment — 4 sesi', id: 1 },
  { treatment: 'Perawatan Jerawat — 2 bulan', id: 2 },
  { treatment: 'Chemical Peeling — 3 sesi', id: 3 },
]

export default function BeforeAfter() {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="text-center mb-14">
          <div className="ornament-divider mb-4">
            <span className="w-2 h-2 rounded-full bg-blush inline-block" />
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-brown-soft">
            Hasil Nyata Pasien Kami
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm"
            >
              <div className="grid grid-cols-2">
                {/* Before */}
                <div className="relative aspect-square">
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(135deg, #9A8B80 0%, #B8A99E ${30 + i * 10}%, #C4B5AA 100%)`,
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" opacity="0.2">
                      <circle cx="20" cy="20" r="12" stroke="white" strokeWidth="1.5" />
                      <circle cx="16" cy="17" r="1.5" fill="white" />
                      <circle cx="24" cy="17" r="1.5" fill="white" />
                      <circle cx="20" cy="23" r="1.5" fill="white" />
                      <circle cx="17" cy="25" r="1" fill="white" />
                    </svg>
                  </div>
                  <span className="absolute bottom-2 left-2 text-[10px] uppercase tracking-wider text-white/70 font-medium">
                    Sebelum
                  </span>
                </div>

                {/* After */}
                <div className="relative aspect-square">
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(135deg, #F2EBE1 0%, #E8C5B8 ${40 + i * 10}%, #D4A898 100%)`,
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" opacity="0.25">
                      <circle cx="20" cy="20" r="12" stroke="white" strokeWidth="1.5" />
                      <path d="M15 22C16.5 24.5 23.5 24.5 25 22" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </div>
                  <span className="absolute bottom-2 right-2 text-[10px] uppercase tracking-wider text-brown-soft/50 font-medium">
                    Sesudah
                  </span>
                </div>
              </div>

              <div className="p-4 text-center">
                <p className="text-sm text-text-muted">{item.treatment}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-xs text-text-muted mt-8">
          *Foto merupakan ilustrasi. Hasil aktual dapat berbeda per individu.
        </p>
      </div>
    </section>
  )
}
