import { useEffect } from 'react'
import { AlurKunjungan } from './components/AlurKunjungan.jsx'
import { DokterMata } from './components/DokterMata.jsx'
import { Footer } from './components/Footer.jsx'
import { Header } from './components/Header.jsx'
import { Hero } from './components/Hero.jsx'
import { Koleksi } from './components/Koleksi.jsx'
import { LayananOptik } from './components/LayananOptik.jsx'
import { Lokasi } from './components/Lokasi.jsx'
import { Tentang } from './components/Tentang.jsx'

function App() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReducedMotion || !('IntersectionObserver' in window)) return

    const sections = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )

    sections.forEach((section) => {
      section.classList.add('reveal-ready')
      observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Tentang />
        <LayananOptik />
        <DokterMata />
        <Koleksi />
        <AlurKunjungan />
        <Lokasi />
      </main>
      <Footer />
    </>
  )
}

export default App
