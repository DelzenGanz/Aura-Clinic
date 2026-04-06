import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Layanan', href: '#services' },
  { label: 'Dokter', href: '#doctors' },
  { label: 'Harga', href: '#pricing' },
  { label: 'Testimoni', href: '#testimonials' },
  { label: 'Kontak', href: '#contact' },
]

function LogoIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 2C14 2 16 6 16 10C16 14 14 16 14 16C14 16 12 14 12 10C12 6 14 2 14 2Z" fill="#C9896F" opacity="0.8" />
      <path d="M14 16C14 16 18 14 20 10C22 6 21 3 21 3C21 3 23 7 21 12C19 17 14 16 14 16Z" fill="#E8C5B8" />
      <path d="M14 16C14 16 10 14 8 10C6 6 7 3 7 3C7 3 5 7 7 12C9 17 14 16 14 16Z" fill="#E8C5B8" />
      <path d="M14 16C14 16 14 20 14 24" stroke="#C9896F" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M11 20C12 19 14 18 17 20" stroke="#B06B55" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
    </svg>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream/80 backdrop-blur-lg shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <LogoIcon />
            <span className="font-heading text-xl sm:text-2xl font-semibold text-brown-soft">
              Aura Skin Clinic
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-text-muted hover:text-brown-soft transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="bg-rose text-white text-sm px-5 py-2.5 rounded-full hover:bg-blush-deep transition-colors duration-200"
            >
              Konsultasi Gratis
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-brown-soft"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden bg-cream/95 backdrop-blur-lg border-t border-blush/30"
          >
            <div className="px-4 py-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-text-muted hover:text-brown-soft py-2 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="bg-rose text-white text-center px-5 py-2.5 rounded-full hover:bg-blush-deep transition-colors mt-2"
              >
                Konsultasi Gratis
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
