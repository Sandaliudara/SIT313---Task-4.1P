export default function Card({ image, title, desc, metaLeft, metaRight }) {
  return (
    <article className="card">
      <img src={image} alt={title} />
      <div className="card-body">
        <div className="card-title">{title}</div>
        <p className="card-desc">{desc}</p>
        <div className="card-meta">
          <span>{metaLeft}</span>
          <span className="star">★</span>
          <span>{metaRight}</span>
        </div>
      </div>
    </article>
  )
}
