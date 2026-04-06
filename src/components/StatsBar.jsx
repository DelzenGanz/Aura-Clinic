import { motion } from 'framer-motion'

const stats = [
  { number: '8+', label: 'Tahun Pengalaman' },
  { number: '1.200+', label: 'Pasien Ditangani' },
  { number: '15+', label: 'Jenis Treatment' },
  { number: '4.9★', label: 'Rating Google' },
]

export default function StatsBar() {
  return (
    <section className="bg-blush/20 py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-brown-soft">
                {stat.number}
              </div>
              <div className="text-text-muted text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
