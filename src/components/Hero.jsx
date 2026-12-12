import { PhotoPlaceholder } from './PhotoPlaceholder.jsx'

export function Hero() {
  return (
    <section className="hero-section" id="beranda">
      <div className="hero-inner section-wrap">
        <div className="hero-copy">
          <p className="eyebrow">Optik &amp; praktik dokter spesialis mata</p>
          <h1>
            Melihat
            <br />
            lebih <span>nyaman.</span>
          </h1>
          <p className="hero-description">
            Layanan optik dan praktik dokter spesialis mata, dalam satu tempat.
          </p>
          <div className="hero-actions">
            <a className="button" href="#dokter-mata">
              Lihat jadwal dokter
            </a>
            <a className="text-link" href="#optik">
              Jelajahi layanan
            </a>
          </div>
        </div>
        <div className="hero-art">
          <div className="hero-orbit" aria-hidden="true" />
          <PhotoPlaceholder
            description="kacamata dan suasana Safa Optik"
            className="hero-photo"
          />
          <span className="hero-image-index" aria-hidden="true">
            S / 01
          </span>
        </div>
        <nav className="hero-index" aria-label="Jelajahi halaman">
          <a href="#optik" aria-label="Ke layanan optik">
            <span>01</span> Optik
          </a>
          <a href="#dokter-mata" aria-label="Ke dokter mata">
            <span>02</span> Dokter
          </a>
          <a href="#lokasi" aria-label="Ke lokasi">
            <span>03</span> Lokasi
          </a>
        </nav>
      </div>
      <div className="hero-feature-band">
        <div className="section-wrap hero-features">
          <a href="#optik">
            <span className="feature-index">01</span>
            <span>
              <strong>Layanan optik</strong>
              <small>Pemeriksaan refraksi dan kebutuhan kacamata</small>
            </span>
          </a>
          <a href="#optik">
            <span className="feature-index">02</span>
            <span>
              <strong>Pilihan frame &amp; lensa</strong>
              <small>Bantuan memilih sesuai kebutuhan Anda</small>
            </span>
          </a>
          <a href="#dokter-mata">
            <span className="feature-index">03</span>
            <span>
              <strong>Praktik dokter mata</strong>
              <small>Lihat jadwal dan informasi praktik</small>
            </span>
          </a>
          <a href="#lokasi">
            <span className="feature-index">04</span>
            <span>
              <strong>Lokasi &amp; kontak</strong>
              <small>Informasi sebelum Anda berkunjung</small>
            </span>
          </a>
        </div>
      </div>
      <a className="scroll-cue" href="#tentang">
        <span className="scroll-cue-mark" aria-hidden="true" />
        Gulir untuk mengenal Safa Optik
      </a>
    </section>
  )
}
