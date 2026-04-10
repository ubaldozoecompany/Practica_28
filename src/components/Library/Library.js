import Song from  "../Song/Song";
import "./styles.css";

// 3. Componente Library (Muestra canciones guardadas)
const Library = ({ library }) => (
  <section className="my-library">
    <h2>Mi Biblioteca ({library.length})</h2>
    {library.length === 0 ? <p>Biblioteca vacía</p> : 
      library.map((song) => (
        <Song key={song.id} song={song} />
      ))
    }
  </section>
);
export default Library;
