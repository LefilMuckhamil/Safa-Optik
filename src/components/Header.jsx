import { useEffect, useState } from 'react'
import { contact } from '../data/content.js'

const links = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#optik', label: 'Optik' },
  { href: '#dokter-mata', label: 'Dokter Mata' },
  { href: '#lokasi', label: 'Lokasi' },
]

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined

    const sections = links
      .map(({ href }) => document.querySelector(href))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries.find((entry) => entry.isIntersecting)
        if (visibleSection) setActiveSection(`#${visibleSection.target.id}`)
      },
      { rootMargin: '-25% 0px -65% 0px' },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#beranda" onClick={closeMenu}>
          Safa Optik
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? 'Tutup menu' : 'Menu'}
        </button>
        <nav
          id="primary-navigation"
          className={`navigation ${menuOpen ? 'navigation-open' : ''}`}
          aria-label="Navigasi utama"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={activeSection === link.href ? 'location' : undefined}
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}
          <a
            className="button button-small"
            href={contact.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
          >
            Hubungi via WhatsApp
          </a>
        </nav>
      </div>
    </header>
  )
}
