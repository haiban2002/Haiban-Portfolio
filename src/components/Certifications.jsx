import { certifications, languages } from '../data.js'
import SectionHead from './SectionHead.jsx'
import Reveal from './Reveal.jsx'

export default function Certifications() {
  return (
    <>
      <section id="certifications">
        <SectionHead num="05" title="Certifications" />
        <div className="cert-grid">
          {certifications.map((c) => (
            <Reveal as="div" key={c} className="cert-item">
              <div className="chk">✓</div>{c}
            </Reveal>
          ))}
        </div>
      </section>

      <section id="languages">
        <SectionHead num="06" title="Languages" />
        <div className="lang-row">
          {languages.map((l) => (
            <div key={l} className="lang-pill">{l}</div>
          ))}
        </div>
      </section>
    </>
  )
}
