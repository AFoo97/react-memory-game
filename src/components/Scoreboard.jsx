export default function Scoreboard({ score, best, onReset, disabled }) {
return (
<div className="scoreboard">
<div className="score"><small>Score</small> {score}</div>
<div className="score"><small>Best</small> {best}</div>
<button className="btn" onClick={onReset} disabled={disabled}>
New Deck
</button>
</div>
)
}