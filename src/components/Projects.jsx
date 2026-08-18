import { projects } from '../data.js'
import SectionHead from './SectionHead.jsx'
import Reveal from './Reveal.jsx'

export default function Projects() {
  return (
    <section id="projects">
      <SectionHead num="03" title="Projects" />
      <div className="proj-grid">
        {projects.map((p) => (
          <Reveal key={p.tag} className="proj-card">
            <div className="proj-head"><span>{p.tag}</span><span>{p.stack}</span></div>
            <div className="proj-body">
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <ul>
                {p.points.map((pt, i) => <li key={i}>{pt}</li>)}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
