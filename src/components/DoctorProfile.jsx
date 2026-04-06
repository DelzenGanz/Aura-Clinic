import { motion } from 'framer-motion'
import { Award } from 'lucide-react'

const doctors = [
  {
    name: 'dr. Anastasia Putri, Sp.KK',
    specialty: 'Spesialis Dermatologi & Venereologi',
    description:
      'Lulusan FK Undip. Berpengalaman 10 tahun di bidang kulit dan estetika.',
    initials: 'AP',
    gradient: 'linear-gradient(135deg, #E8C5B8 0%, #C9896F 100%)',
  },
  {
    name: 'dr. Rania Hartati',
    specialty: 'Dokter Estetika Medis',
    description:
      'Certified aesthetic practitioner. Spesialis perawatan anti-aging dan skin rejuvenation.',
    initials: 'RH',
    gradient: 'linear-gradient(135deg, #C9896F 0%, #B06B55 100%)',
  },
]

export default function DoctorProfile() {
  return (
    <section id="doctors" className="py-20 sm:py-28 bg-cream-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="text-center mb-14">
          <div className="ornament-divider mb-4">
            <span className="w-2 h-2 rounded-full bg-blush inline-block" />
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-brown-soft">
            Tim Dokter Kami
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {doctors.map((doctor, i) => (
            <motion.div
              key={doctor.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-white rounded-3xl p-8 text-center"
            >
              {/* Avatar */}
              <div className="mx-auto mb-6">
                <div
                  className="w-28 h-28 rounded-full mx-auto flex items-center justify-center"
                  style={{ background: doctor.gradient }}
                >
                  <span className="font-heading text-2xl font-semibold text-white">
                    {doctor.initials}
                  </span>
                </div>
              </div>

              <h3 className="font-heading text-xl font-semibold text-brown-soft mb-1">
                {doctor.name}
              </h3>
              <p className="text-rose text-sm font-medium mb-3">
                {doctor.specialty}
              </p>
              <p className="text-text-muted text-sm leading-relaxed mb-4">
                {doctor.description}
              </p>

              {/* Badge */}
              <div className="inline-flex items-center gap-1.5 bg-blush/20 px-3 py-1.5 rounded-full">
                <Award size={14} className="text-rose" />
                <span className="text-xs text-rose font-medium">Tersertifikasi</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
