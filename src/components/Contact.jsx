import { profile } from '../data.js'
import Reveal from './Reveal.jsx'

export default function Contact() {
  return (
    <footer id="contact">
      <Reveal as="div" className="contact-box">
        <h2>Let's build something reliable.</h2>
        <p>Open to software development and web application roles.</p>
        <div className="contact-links">
          <a className="btn btn-primary" href={`mailto:${profile.email}`}>→ {profile.email}</a>
          <a className="btn btn-outline" href={profile.github} target="_blank" rel="noopener noreferrer">→ {profile.githubLabel}</a>
          <a className="btn btn-outline" href={profile.linkedin} target="_blank" rel="noopener noreferrer">→ {profile.linkedinLabel}</a>
          <a className="btn btn-outline" href={`tel:${profile.phone.replace(/\s/g, '')}`}>→ {profile.phone}</a>
        </div>
      </Reveal>
      <div className="foot-meta">
        <span>© 2026 {profile.name}</span>
        <span>built with React · Vite</span>
      </div>
    </footer>
  )
}
