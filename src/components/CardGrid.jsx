import Card from './Card'


export default function CardGrid({ cards, onCardClick, loading }) {
if (loading) {
return (
<div className="grid">
{Array.from({ length: 12 }).map((_, i) => (
<div key={i} className="skeleton" />
))}
</div>
)
}


return (
<div className="grid">
{cards.map((c) => (
<Card key={c.id} id={c.id} title={c.name} image={c.image} onClick={onCardClick} />
))}
</div>
)
}