import styles from './RatingStars.module.css'

function RatingStars({ rating, maxRating = 10 }) {
  const percentage = (rating / maxRating) * 100

  return (
    <div className={styles.wrapper}>
      <div className={styles.starsTrack}>
        <div className={styles.starsFill} style={{ width: `${percentage}%` }}>
          {'★★★★★'}
        </div>
        <div className={styles.starsEmpty}>{'★★★★★'}</div>
      </div>
      <span className={styles.score}>{rating.toFixed(1)}</span>
    </div>
  )
}

export default RatingStars
