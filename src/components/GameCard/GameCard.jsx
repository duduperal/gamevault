import { useNavigate } from 'react-router-dom'
import RatingStars from '../RatingStars/RatingStars'
import styles from './GameCard.module.css'

function GameCard({ id, title, genre, rating, coverGradient, icon, shortDescription, developer, year }) {
  const navigate = useNavigate()

  return (
    <article
      className={styles.card}
      onClick={() => navigate(`/game/${id}`)}
      role="button"
      aria-label={`Ver detalhes de ${title}`}
    >
      <div className={styles.cover} style={{ background: coverGradient }}>
        <span className={styles.icon}>{icon}</span>
        <span className={styles.genre}>{genre}</span>
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.developer}>{developer} · {year}</p>
        <p className={styles.description}>{shortDescription}</p>
        <div className={styles.footer}>
          <RatingStars rating={rating} />
          <span className={styles.cta}>Ver mais →</span>
        </div>
      </div>
    </article>
  )
}

export default GameCard
