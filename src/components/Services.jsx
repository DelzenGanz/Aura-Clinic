import { motion } from 'framer-motion'

const services = [
  {
    name: 'Facial & Peeling',
    description: 'Membersihkan dan meremajakan kulit dari sel mati',
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="16" r="8" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 28C12 24 15 22 20 22C25 22 28 24 28 28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M16 12C17 10 19 9 20 9" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
        <circle cx="20" cy="36" r="1" fill="currentColor" opacity="0.3" />
      </svg>
    ),
  },
  {
    name: 'Laser Treatment',
    description: 'Mengatasi flek, bekas jerawat, dan pori-pori besar',
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path d="M8 20L32 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M20 8L20 32" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="20" cy="20" r="6" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="20" cy="20" r="2" fill="currentColor" opacity="0.4" />
        <path d="M12 12L16 16" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
        <path d="M24 24L28 28" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
      </svg>
    ),
  },
  {
    name: 'Botox & Filler',
    description: 'Peremajaan wajah non-bedah yang natural',
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <rect x="16" y="6" width="8" height="20" rx="4" stroke="currentColor" strokeWidth="1.5" />
        <path d="M20 26V34" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M16 34H24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M18 12H22" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
        <path d="M18 16H22" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
      </svg>
    ),
  },
  {
    name: 'Perawatan Jerawat',
    description: 'Program khusus untuk kulit berjerawat dan beruntusan',
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="12" stroke="currentColor" strokeWidth="1.5" />
        <path d="M15 18C15.5 16 17 15 20 15C23 15 24.5 16 25 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M14 24C16 26 18 27 20 27C22 27 24 26 26 24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="16" cy="21" r="1.5" fill="currentColor" opacity="0.3" />
        <circle cx="24" cy="21" r="1.5" fill="currentColor" opacity="0.3" />
      </svg>
    ),
  },
  {
    name: 'Tanam Benang',
    description: 'Lifting wajah tanpa operasi, hasil instan',
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path d="M10 30C14 14 26 14 30 30" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M14 26L14 18" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeDasharray="2 2" />
        <path d="M20 24L20 12" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeDasharray="2 2" />
        <path d="M26 26L26 18" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeDasharray="2 2" />
        <circle cx="14" cy="16" r="1.5" fill="currentColor" opacity="0.4" />
        <circle cx="20" cy="10" r="1.5" fill="currentColor" opacity="0.4" />
        <circle cx="26" cy="16" r="1.5" fill="currentColor" opacity="0.4" />
      </svg>
    ),
  },
  {
    name: 'Skincare Konsultasi',
    description: 'Rekomendasi skincare personal sesuai jenis kulit',
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <rect x="12" y="8" width="16" height="24" rx="3" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="20" cy="18" r="4" stroke="currentColor" strokeWidth="1.5" />
        <path d="M20 14V22" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
        <path d="M16 18H24" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
        <path d="M16 28H24" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
      </svg>
    ),
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
}

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-cream-dark/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="text-center mb-14">
          <div className="ornament-divider mb-4">
            <span className="w-2 h-2 rounded-full bg-blush inline-block" />
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-brown-soft">
            Layanan Kami
          </h2>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          transition={{ staggerChildren: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.name}
              variants={cardVariants}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -4, boxShadow: '0 12px 32px rgba(61,43,31,0.08)' }}
              className="bg-white rounded-2xl p-6 sm:p-8 cursor-pointer transition-shadow duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-blush/20 flex items-center justify-center text-rose mb-5">
                {service.icon}
              </div>
              <h3 className="font-heading text-xl font-semibold text-brown-soft mb-2">
                {service.name}
              </h3>
              <p className="text-text-muted text-sm leading-relaxed mb-4">
                {service.description}
              </p>
              <span className="text-rose text-sm font-medium hover:text-blush-deep transition-colors">
                Selengkapnya →
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
