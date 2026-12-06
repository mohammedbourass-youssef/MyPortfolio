import { useEffect, useState } from 'react'
import { CalendarDays, MapPin, Trophy, X } from 'lucide-react'
import { competitions } from '../data/competitions'
import { assetUrl } from '../lib/assets'
import type { Lang, T } from '../lib/i18n'
import SectionHeading from './SectionHeading'

type Lightbox = { src: string; alt: string }

function ImageButton({ src, alt, label, className, onOpen }: { src: string; alt: string; label: string; className: string; onOpen: (item: Lightbox) => void }) {
  return <button type="button" className={className} onClick={() => onOpen({ src, alt })} aria-label={label}>
    <img src={src} alt={alt} loading="lazy" decoding="async" />
  </button>
}

export default function CompetitionsSection({ lang, t }: { lang: Lang; t: T }) {
  const [lightbox, setLightbox] = useState<Lightbox | null>(null)

  useEffect(() => {
    if (!lightbox) return
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setLightbox(null) }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [lightbox])

  return <>
    <SectionHeading eyebrow={`[ SEC_04B // ${t.sections.competitions} ]`} title={t.competitions.title} subtitle={t.competitions.subtitle} />
    <div className="competitions-list">{competitions.map(competition => <article className="competition-card" key={competition.id}>
      <div className="competition-head">
        <div>
          <span className="competition-badge"><Trophy size={14} />{competition.badge[lang]}</span>
          <h3>{competition.name}</h3>
        </div>
        <div className="competition-meta">
          <span><CalendarDays size={14} />{competition.date[lang]}</span>
          <span><MapPin size={14} />{competition.place}</span>
        </div>
      </div>
      <p className="competition-description">{competition.description[lang]}</p>
      <div className="competition-gallery">
        <div className="competition-block">
          <span className="competition-label">{t.competitions.photos}</span>
          <div className="competition-photos">{competition.photos.map(photo => <ImageButton key={photo.src} src={assetUrl(photo.src)} alt={photo.alt[lang]} label={`${t.competitions.openImage}: ${photo.alt[lang]}`} className="competition-photo" onOpen={setLightbox} />)}</div>
        </div>
        <div className="competition-block">
          <span className="competition-label">{t.competitions.certificates}</span>
          <div className="competition-certificates">{competition.certificates.map(cert => <figure className="competition-certificate" key={cert.src}>
            <ImageButton src={assetUrl(cert.src)} alt={cert.alt[lang]} label={`${t.competitions.openImage}: ${cert.caption[lang]}`} className="competition-certificate-image" onOpen={setLightbox} />
            <figcaption>{cert.caption[lang]}</figcaption>
          </figure>)}</div>
        </div>
      </div>
    </article>)}</div>
    {lightbox && <div className="lightbox-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setLightbox(null) }}>
      <div className="lightbox-dialog" role="dialog" aria-modal="true" aria-label={lightbox.alt}>
        <button className="icon-button lightbox-close" onClick={() => setLightbox(null)} aria-label={t.competitions.close}><X size={19} /></button>
        <img src={lightbox.src} alt={lightbox.alt} />
      </div>
    </div>}
  </>
}
