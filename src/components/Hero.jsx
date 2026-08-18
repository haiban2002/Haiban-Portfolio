import { profile } from '../data.js'

export default function Hero() {
  return (
    <section className="hero" style={{ borderTop: 'none' }}>
      <div>
        <div className="eyebrow">SOFTWARE DEVELOPER · AVAILABLE FOR OPPORTUNITIES</div>
        <h1>
          {profile.name}
          <br />
          <span className="accent">builds reliable</span>
          <br />
          web software.
        </h1>

        <div className="terminal">
          <div className="terminal-bar">
            <span></span><span></span><span></span>
            <div className="label">about.js</div>
          </div>
          <div className="terminal-body">
            <span className="key">const</span> developer = {'{'}<br />
            &nbsp;&nbsp;stack: [<span className="str">'Java'</span>, <span className="str">'JavaScript'</span>, <span className="str">'SQL'</span>, <span className="str">'MySQL'</span>],<br />
            &nbsp;&nbsp;focus: <span className="str">'web apps, debugging, databases'</span>,<br />
            &nbsp;&nbsp;based: <span className="str">'India'</span><br />
            {'}'};<span className="cursor"></span>
          </div>
        </div>

        <p className="hero-sub">{profile.summary}</p>

        <div className="cta-row">
          <a className="btn btn-primary" href={profile.github} target="_blank" rel="noopener noreferrer">→ GitHub</a>
          <a className="btn btn-outline" href={profile.linkedin} target="_blank" rel="noopener noreferrer">→ LinkedIn</a>
          <a className="btn btn-outline" href={`mailto:${profile.email}`}>→ Email</a>
        </div>
      </div>

      <div className="portrait-frame">
        <div className="glow"></div>
        <div className="ring"></div>
        <img src="/profile.jpg" alt={`Portrait of ${profile.name}`} />
        <div className="portrait-tag">// {profile.phone}</div>
      </div>
    </section>
  )
}
