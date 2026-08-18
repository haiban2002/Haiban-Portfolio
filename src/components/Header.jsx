const sections = ['experience', 'projects', 'skills', 'contact']

export default function Header() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header>
      <nav>
        <button className="logo" onClick={() => scrollTo('root')} aria-label="Back to top">
          <span className="dot"></span>haiban.dev
        </button>
        <div className="navlinks">
          {sections.map((id) => (
            <button key={id} onClick={() => scrollTo(id)}>{id}</button>
          ))}
        </div>
      </nav>
    </header>
  )
}
