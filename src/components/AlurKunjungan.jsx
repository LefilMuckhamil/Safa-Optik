import { visitSteps } from '../data/content.js'

export function AlurKunjungan() {
  return (
    <section className="visit-section" data-reveal>
      <div className="section-wrap">
        <div className="section-heading">
          <p className="eyebrow">Alur kunjungan</p>
          <h2>Rencanakan kunjungan dengan mudah.</h2>
        </div>
        <ol className="visit-list">
          {visitSteps.map((step, index) => (
            <li key={step}>
              <span className="visit-number">0{index + 1}</span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
