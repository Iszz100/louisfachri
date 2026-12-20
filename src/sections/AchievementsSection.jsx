import { Link } from 'react-router'
import { FaTrophy } from 'react-icons/fa6'
import { certifications } from '../data/certifications'
const highlights = [
  'cert-23',
  'cert-25',
  'cert-22',
  'cert-24',
  'cert-21',
  'cert-19',
  'cert-17',
  'cert-13',
].map((id) => certifications.find((c) => c.id === id))
export default function AchievementsSection() {
  return (
    <section
      className="section-padding achievement-section"
      aria-labelledby="achievements-heading"
    >
      <div className="container-shell">
        <p className="lab-eyebrow">06 / CTF & cybersecurity achievements</p>
        <h2 className="lab-title" id="achievements-heading">
          Belajar di lab.
          <br />
          <span className="text-emerald-300">Bertumbuh di kompetisi.</span>
        </h2>
        <p className="mt-5 max-w-2xl text-slate-400 leading-7">
          Pencapaian kompetitif yang tercatat dalam sertifikat. Setiap tantangan
          menjadi kesempatan untuk menguji cara berpikir dan belajar bersama
          tim.
        </p>
        <div className="achievement-grid">
          {highlights.map((cert, i) => (
            <article key={cert.id} className="achievement-card">
              <div className="flex items-center justify-between">
                <FaTrophy
                  className={i < 4 ? 'text-amber-200' : 'text-cyan-200'}
                  aria-hidden="true"
                />
                <span className="text-xs font-mono text-slate-400">
                  {cert.skills.includes('LKS') ? 'LKS' : 'CTF'} / {cert.year}
                </span>
              </div>
              <p className="achievement-rank">{cert.title.match(/^(Juara [12]|Best Attacker|Finalis|Top 10 Honorable Mention|Top 18 Nasional)/)?.[0]}</p>
              <h3 className="mt-3 text-lg font-semibold">{cert.title}</h3>
              <p className="mt-3 text-sm text-slate-400">{cert.issuer}</p>
              <details className="mt-5">
                <summary className="cursor-pointer text-sm text-cyan-200 py-3">
                  Preview sertifikat
                </summary>
                <img
                  src={cert.imageMedium}
                  srcSet={`${cert.imageSmall} 480w, ${cert.imageMedium} 640w`}
                  sizes="(max-width:767px) 90vw, 380px"
                  width={cert.imageWidth}
                  height={cert.imageHeight}
                  alt={cert.title}
                  loading="lazy"
                  className="mt-3 w-full object-contain rounded-lg"
                />
              </details>
              <Link className="lab-link" to={`/sertifikasi#${cert.id}`}>
                Detail pencapaian ↗
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
