import styles from './GenreFilter.module.css'

function GenreFilter({ genres, selectedGenre, onGenreChange }) {
  return (
    <div className={styles.wrapper} role="group" aria-label="Filtrar por gênero">
      {genres.map((genre) => (
        <button
          key={genre}
          className={selectedGenre === genre ? `${styles.btn} ${styles.active}` : styles.btn}
          onClick={() => onGenreChange(genre)}
        >
          {genre}
        </button>
      ))}
    </div>
  )
}

export default GenreFilter
