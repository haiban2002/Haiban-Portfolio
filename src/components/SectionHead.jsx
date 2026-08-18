export default function SectionHead({ num, title }) {
  return (
    <div className="sec-head">
      <span className="sec-num">{num}</span>
      <span className="sec-title">{title}</span>
      <div className="sec-line"></div>
    </div>
  )
}
