import Scoreboard from './components/Scoreboard';
import CardGrid from './components/CardGrid';
import { useMemoryGame } from './hooks/useMemoryGame';


export default function App() {
const {
cards,
score,
best,
loading,
error,
handleCardClick,
loadNewDeck,
} = useMemoryGame({ cardCount: 12 });


return (
<div className="app">
<header className="container header">
<h1 className="title">React Memory Game</h1>
<p className="subtitle">Don’t click the same Pokémon twice!</p>
<Scoreboard score={score} best={best} onReset={loadNewDeck} disabled={loading} />
</header>


<main className="container">
{error ? (
<div className="error">{error}</div>
) : (
<CardGrid cards={cards} onCardClick={handleCardClick} loading={loading} />
)}
</main>


<footer className="footer">
Can you memorise them all?
</footer>
</div>
);
}