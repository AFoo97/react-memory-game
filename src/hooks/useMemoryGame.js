import { useEffect, useMemo, useRef, useState } from 'react'
import { shuffle } from '../utils/shuffle'
import { getPokemonByIds, getRandomUniqueIds } from '../api/pokeApi'


export function useMemoryGame({ cardCount = 12 } = {}) {
const [cards, setCards] = useState([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState(null)


const [score, setScore] = useState(0)
const [best, setBest] = useState(() => {
const saved = localStorage.getItem('best-score')
return saved ? Number(saved) : 0
})
const clickedIdsRef = useRef(new Set())


const canInteract = useMemo(() => !loading && !error, [loading, error])


async function loadNewDeck() {
try {
setLoading(true)
setError(null)
const ids = getRandomUniqueIds(cardCount)
const data = await getPokemonByIds(ids)
setCards(shuffle(data)) // shuffle on mount
} catch (e) {
setError(e.message || 'Failed to load cards')
} finally {
setLoading(false)
clickedIdsRef.current.clear()
setScore(0)
}
}


useEffect(() => {
loadNewDeck()
}, [])


function reshuffle() {
setCards((prev) => shuffle(prev))
}


function handleCardClick(id) {
if (!canInteract) return
const seen = clickedIdsRef.current


if (seen.has(id)) {
// Lose condition — reset score, keep best
setScore(0)
seen.clear()
reshuffle()
return
}


// New unique click — increase score
seen.add(id)
setScore((s) => {
const next = s + 1
if (next > best) {
setBest(next)
localStorage.setItem('best-score', String(next))
}
return next
})


// Always reshuffle after a click
reshuffle()
}


return {
cards,
score,
best,
loading,
error,
canInteract,
handleCardClick,
loadNewDeck,
}
}