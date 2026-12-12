import { contact } from '../data/content.js'

export function Lokasi() {
  return (
    <section
      className="location-section section-wrap"
      id="lokasi"
      data-reveal
    >
      <div className="location-copy">
        <p className="eyebrow">Lokasi dan kontak</p>
        <h2>Kami menantikan kunjungan Anda.</h2>
        <dl className="contact-list">
          <div>
            <dt>Alamat</dt>
            <dd>{contact.address}</dd>
          </div>
          <div>
            <dt>Jam buka</dt>
            <dd>{contact.openingHours}</dd>
          </div>
          <div>
            <dt>WhatsApp</dt>
            <dd>
              <a href={contact.whatsappUrl} target="_blank" rel="noreferrer">
                {contact.whatsapp}
              </a>
            </dd>
          </div>
        </dl>
        <a
          className="button"
          href={contact.whatsappUrl}
          target="_blank"
          rel="noreferrer"
        >
          Hubungi via WhatsApp
        </a>
      </div>
      <div className="map-frame">
        <iframe
          title="Peta lokasi Safa Optik"
          src="https://maps.google.com/maps?q=%5BALAMAT%5D&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </section>
  )
}
