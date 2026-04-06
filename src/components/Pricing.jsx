import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const plans = [
  {
    name: 'Konsultasi',
    price: 'Rp 150.000',
    popular: false,
    features: [
      'Pemeriksaan kulit',
      'Rekomendasi treatment',
      'Resep skincare',
    ],
    cta: 'Booking Sekarang',
    waText: 'Halo%2C%20saya%20ingin%20booking%20konsultasi%20di%20Aura%20Skin%20Clinic',
  },
  {
    name: 'Paket Perawatan Dasar',
    price: 'Rp 500.000',
    priceNote: '/ sesi',
    popular: true,
    features: [
      '1x facial premium',
      '1x konsultasi dokter',
      'Take-home skincare kit',
    ],
    cta: 'Booking Sekarang',
    waText: 'Halo%2C%20saya%20ingin%20booking%20Paket%20Perawatan%20Dasar%20di%20Aura%20Skin%20Clinic',
  },
  {
    name: 'Paket Premium',
    price: 'Mulai Rp 1.500.000',
    popular: false,
    features: [
      'Laser treatment',
      'Filler/botox (sesuai kebutuhan)',
      'Follow-up 1 bulan',
    ],
    cta: 'Konsultasi Dulu',
    waText: 'Halo%2C%20saya%20ingin%20konsultasi%20untuk%20Paket%20Premium%20di%20Aura%20Skin%20Clinic',
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 sm:py-28 bg-cream-dark/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="text-center mb-14">
          <div className="ornament-divider mb-4">
            <span className="w-2 h-2 rounded-full bg-blush inline-block" />
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-brown-soft">
            Investasi untuk Kulitmu
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative bg-white rounded-3xl p-8 text-center ${
                plan.popular
                  ? 'border-2 border-rose shadow-lg scale-[1.02]'
                  : 'border border-blush/30'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-rose text-white text-xs font-medium px-4 py-1 rounded-full flex items-center gap-1">
                  <Star size={12} fill="currentColor" />
                  Paling Populer
                </div>
              )}

              <h3 className="font-heading text-xl font-semibold text-brown-soft mb-4 mt-2">
                {plan.name}
              </h3>

              <div className="mb-6">
                <span className="font-heading text-3xl sm:text-4xl font-semibold text-brown-soft">
                  {plan.price}
                </span>
                {plan.priceNote && (
                  <span className="text-text-muted text-sm ml-1">
                    {plan.priceNote}
                  </span>
                )}
              </div>

              <ul className="space-y-3 mb-8 text-left">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-text-muted"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-rose shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href={`https://wa.me/6281234567890?text=${plan.waText}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`block w-full py-3 rounded-full text-sm font-medium transition-all duration-200 ${
                  plan.popular
                    ? 'bg-rose text-white hover:bg-blush-deep'
                    : 'border border-rose text-rose hover:bg-rose hover:text-white'
                }`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
