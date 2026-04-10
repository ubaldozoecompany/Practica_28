import "./styles.css";


// 1. Componente Song (Renderiza cada canción)
const Song = ({ song, children }) => (
  <article className="song-card">
    <h3>{song.title}</h3>
    <p>{song.artist}</p>
     <p>{song.duration}</p>
    {children} {/* Aquí se renderizará el botón */}
  </article>
);
export default Song;
/*
const Song = ({title, artist, duration}) => {
    return(
            <article className='cards'>            
                <h3>{title}</h3>
                <p>{artist}</p>
                <p>{duration}</p>
                <button>Agregar a biblioteca</button>
            </article>
    )
}
export default Song;
*/