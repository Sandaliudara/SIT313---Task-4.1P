import Card from './Card.jsx'

export default function CardGrid({ items, type }) {
  // type: "article" | "tutorial" → controls which fields to show in meta
  return (
    <div className="grid">
      {items.map(item => (
        <Card
          key={item.id}
          image={item.image}
          title={item.title}
          desc={item.desc}
          metaLeft={type === 'article' ? item.tags : item.tags}
          metaRight={
            type === 'article' ? `${item.rating} · ${item.author}` : `${item.rating} · ${item.user}`
          }
        />
      ))}
    </div>
  )
}
