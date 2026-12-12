import { PhotoPlaceholder } from './PhotoPlaceholder.jsx'

export function Tentang() {
  return (
    <section
      className="about-section section-wrap section-grid"
      id="tentang"
      data-reveal
    >
      <div className="section-copy">
        <p className="eyebrow">Tentang Safa Optik</p>
        <h2>Perhatian sederhana, suasana yang menenangkan.</h2>
        <p>
          Safa Optik adalah toko kacamata yang juga menyediakan praktik dokter
          spesialis mata. Kami menyambut Anda untuk mencari informasi dan
          mendapatkan bantuan sesuai kebutuhan.
        </p>
      </div>
      <PhotoPlaceholder description="toko Safa Optik" className="about-photo" />
    </section>
  )
}
