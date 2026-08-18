import { experience } from '../data.js'
import SectionHead from './SectionHead.jsx'
import Reveal from './Reveal.jsx'

export default function Experience() {
  return (
    <section id="experience">
      <SectionHead num="01" title="Experience" />
      {experience.map((job) => (
        <Reveal key={job.company} className="exp-card">
          <div className="exp-top">
            <div className="exp-role">{job.role}</div>
            <div className="exp-company">{job.company}</div>
          </div>
          <ul className="exp-list">
            {job.points.map((p, i) => <li key={i}>{p}</li>)}
          </ul>
        </Reveal>
      ))}
    </section>
  )
}
