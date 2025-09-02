export async function getPokemonByIds(ids = []) {
const results = await Promise.all(
ids.map(async (id) => {
const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
if (!res.ok) throw new Error(`Failed to fetch Pokémon ${id}`)
const data = await res.json()
// Prefer official artwork; fallback to front_default
const img = data.sprites?.other?.['official-artwork']?.front_default || data.sprites?.front_default
return {
id: data.id,
name: data.name,
image: img,
}
})
)
return results
}


export function getRandomUniqueIds(count = 12, max = 898) {
const set = new Set()
while (set.size < count) {
set.add(1 + Math.floor(Math.random() * max))
}
return Array.from(set)
}