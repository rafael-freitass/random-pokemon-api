import './App.css';
import PokemonCard from './components/PokemonCard/PokemonCard';


function App() {


  return (
    <div className="container">
      <div className="title-container">
        <h1>Galeria de Pokemons</h1>
      </div>

      <div className='pokemons-field'>
        <PokemonCard/>
      </div>

      <div className="api-container">
        <p>Fonte: Pokemon API</p>
        <p>Disponível em: https://pokeapi.co</p>
      </div>
    </div>
  )}

export default App