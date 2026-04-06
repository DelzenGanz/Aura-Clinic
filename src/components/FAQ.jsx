import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'Apakah konsultasi pertama dikenakan biaya?',
    answer: 'Tidak, konsultasi pertama gratis untuk semua pasien baru.',
  },
  {
    question: 'Berapa lama hasil treatment terlihat?',
    answer:
      'Tergantung jenis treatment. Laser biasanya 2–4 sesi, filler instan terlihat.',
  },
  {
    question: 'Apakah treatment aman untuk kulit sensitif?',
    answer:
      'Ya, semua treatment disesuaikan dengan kondisi kulit pasien.',
  },
  {
    question: 'Bagaimana cara membuat janji?',
    answer:
      'Bisa via WhatsApp, Instagram DM, atau langsung datang ke klinik.',
  },
  {
    question: 'Apakah ada jaminan hasil?',
    answer:
      'Kami memberikan evaluasi berkala. Jika hasil tidak sesuai, dokter akan merevisi rencana treatment.',
  },
]

function FAQItem({ faq, isOpen, toggle }) {
  return (
    <div className="border-b border-blush/30 last:border-0">
      <button
        onClick={toggle}
        className="w-full flex items-center justify-between py-5 text-left"
      >
        <span className="font-heading text-lg font-medium text-brown-soft pr-4">
          {faq.question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="shrink-0 text-rose"
        >
          <ChevronDown size={20} />
        </motion.span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-text-muted text-sm leading-relaxed">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section id="faq" className="py-20 sm:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="text-center mb-14">
          <div className="ornament-divider mb-4">
            <span className="w-2 h-2 rounded-full bg-blush inline-block" />
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-brown-soft">
            Pertanyaan Umum
          </h2>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-8">
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              isOpen={openIndex === i}
              toggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
