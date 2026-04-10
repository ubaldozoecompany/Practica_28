import Song from  "../Song/Song";
import "./styles.css";


const SearchResults = ({ results, onAddSong }) => (
  <section className="search-results">
    <h2>Resultados de Búsqueda</h2>
    {results.map((song) => (
      <Song key={song.id} song={song}>
        <button onClick={() => onAddSong(song)}>Agregar a mi biblioteca</button>
      </Song>
    ))}
  </section>
);

export default SearchResults;