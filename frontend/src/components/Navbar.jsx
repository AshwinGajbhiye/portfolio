import React, { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '#about', label: 'ABOUT' },
    { href: '#contributions', label: 'BTC_PAY' },
    { href: '#projects', label: 'PROJECTS' },
    { href: '#achievements', label: 'ACHIEVEMENTS' },
  ]

  return (
    <nav
      className={`fixed top-0 w-full z-50 glass border-b border-white/10 transition-all duration-300 ${
        isScrolled ? 'bg-dark-bg/95' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <span className="text-2xl font-bold mono gradient-text">AG</span>
            <span className="ml-2 text-xs text-orange-500 mono hidden sm:block">
              // Full Stack Developer
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-300 hover:text-orange-500 transition-colors mono text-sm"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="px-4 py-2 bg-orange-500 text-black font-bold rounded hover:bg-orange-400 transition-all mono text-sm"
            >
              CONNECT_WITH_ME
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass border-t border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block px-3 py-2 text-gray-300 hover:text-orange-500 mono"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="block px-3 py-2 text-orange-500 font-bold mono"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              CONNECT
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
