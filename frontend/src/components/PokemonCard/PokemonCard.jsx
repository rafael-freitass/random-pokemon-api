
import { useEffect, useState } from 'react';
import { getPokemonList } from '../../api/pokemonApi';
import './pokemonCard.css';

export default function PokemonCard() {
    const [pokemons, setPokemons] = useState([]);

    useEffect(() => {
        async function fetchPokemons() {
            const data = await getPokemonList();
            setPokemons(data);
        }
        fetchPokemons();
    }, []);

    return (
        <div className="images-container">
            {pokemons.map((pokemon) => (
                <div className="pokemon-card" key={pokemon.id}>
                    <img src={pokemon.image} width="120" alt={pokemon.name} />
                </div>
            ))}
        </div>
    );
}