import { opticalServices } from '../data/content.js'

export function LayananOptik() {
  return (
    <section className="services-section section-wrap" id="optik" data-reveal>
      <div className="section-heading">
        <p className="eyebrow">Layanan optik</p>
        <h2>Bantuan untuk kenyamanan kacamata Anda.</h2>
      </div>
      <ul className="service-list">
        {opticalServices.map((service, index) => (
          <li key={service}>
            <span className="service-number">0{index + 1}</span>
            <span>{service}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
