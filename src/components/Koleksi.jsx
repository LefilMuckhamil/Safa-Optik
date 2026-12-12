import { useEffect, useState } from 'react'
import { collection } from '../data/content.js'
import { PhotoPlaceholder } from './PhotoPlaceholder.jsx'

export function Koleksi() {
  const [activePhoto, setActivePhoto] = useState(null)

  useEffect(() => {
    if (!activePhoto) return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') setActivePhoto(null)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activePhoto])

  return (
    <section
      className="collection-section section-wrap"
      id="koleksi"
      data-reveal
    >
      <div className="section-heading">
        <p className="eyebrow">Koleksi</p>
        <h2>Temukan gaya yang terasa seperti diri Anda.</h2>
        <p>Beberapa pilihan frame yang dapat Anda lihat saat berkunjung.</p>
      </div>
      <div className="gallery">
        {collection.map((item) => (
          <button
            className={`gallery-item ${item.size}`}
            key={item.name}
            type="button"
            onClick={() => setActivePhoto(item)}
            aria-label={`Perbesar foto ${item.name}`}
          >
            <PhotoPlaceholder description={item.name} />
          </button>
        ))}
      </div>
      {activePhoto && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Foto ${activePhoto.name}`}
          onClick={(event) => {
            if (event.target === event.currentTarget) setActivePhoto(null)
          }}
        >
          <button
            className="lightbox-close"
            type="button"
            onClick={() => setActivePhoto(null)}
            autoFocus
          >
            Tutup
          </button>
          <PhotoPlaceholder
            description={activePhoto.name}
            className="lightbox-photo"
          />
        </div>
      )}
    </section>
  )
}
