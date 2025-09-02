export default function Card({ id, title, image, onClick }) {
return (
<button className="card" aria-label={`Card: ${title}`} onClick={() => onClick(id)}>
<img src={image} alt={title} loading="lazy" />
<h3>{title}</h3>
</button>
)
}