import { education } from '../data.js'
import SectionHead from './SectionHead.jsx'
import Reveal from './Reveal.jsx'

export default function Education() {
  return (
    <section id="education">
      <SectionHead num="02" title="Education" />
      <div className="edu-grid">
        {education.map((e) => (
          <Reveal key={e.degree} className="edu-card">
            <div className="deg">{e.degree}</div>
            <div className="school">{e.school}</div>
            <div className="edu-meta"><span>{e.years}</span><span>{e.cgpa}</span></div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
