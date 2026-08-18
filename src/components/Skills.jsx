import { skills } from '../data.js'
import SectionHead from './SectionHead.jsx'
import Reveal from './Reveal.jsx'

export default function Skills() {
  return (
    <section id="skills">
      <SectionHead num="04" title="Technical Skills" />
      <div className="skill-groups">
        {skills.map((group) => (
          <Reveal as="div" key={group.label} className="skill-row">
            <div className="skill-label">{group.label}</div>
            <div className="chip-set">
              {group.items.map((item) => <span key={item} className="chip">{item}</span>)}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
