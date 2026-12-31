export default function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="heading">
      {eyebrow && <p className="label">{eyebrow}</p>}
      <h2>{title}</h2>
      {subtitle && <p className="subtext">{subtitle}</p>}
    </div>
  )
}
