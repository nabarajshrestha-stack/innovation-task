export default function StatsCard({ title, value, subtitle, tone, icon }) {
  return (
    <article className="stats-card">
      <div className={'stats-icon stats-icon-' + tone}>{icon}</div>
      <div className="stats-info">
        <p className="stats-title">{title}</p>
        <p className="stats-value">{value}</p>
        {subtitle && <p className="stats-subtitle">{subtitle}</p>}
      </div>
    </article>
  )
}
