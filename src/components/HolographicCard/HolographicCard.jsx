import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import RatingStars from '../RatingStars/RatingStars'
import styles from './HolographicCard.module.css'

function HolographicCard({ game }) {
  const { id, title, genre, rating, coverGradient, icon, shortDescription, tags, color, duration } = game

  const [rotation, setRotation] = useState({ x: 0, y: 0 })
  const [glare, setGlare] = useState({ x: 50, y: 50 })
  const [isHovered, setIsHovered] = useState(false)
  const cardRef = useRef(null)
  const navigate = useNavigate()

  function handleMouseMove(e) {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const rotX = -((e.clientY - cy) / (rect.height / 2)) * 14
    const rotY = ((e.clientX - cx) / (rect.width / 2)) * 14
    const gX = ((e.clientX - rect.left) / rect.width) * 100
    const gY = ((e.clientY - rect.top) / rect.height) * 100
    setRotation({ x: rotX, y: rotY })
    setGlare({ x: gX, y: gY })
  }

  function handleMouseEnter() {
    setIsHovered(true)
  }

  function handleMouseLeave() {
    setIsHovered(false)
    setRotation({ x: 0, y: 0 })
    setGlare({ x: 50, y: 50 })
  }

  return (
    <div
      ref={cardRef}
      className={`${styles.card} ${isHovered ? styles.hovered : ''}`}
      style={{
        transform: `perspective(900px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(${isHovered ? 1.06 : 1})`,
        transition: isHovered ? 'transform 0.08s linear' : 'transform 0.55s ease',
        '--glare-x': `${glare.x}%`,
        '--glare-y': `${glare.y}%`,
        '--card-color': color,
        background: coverGradient,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => navigate(`/game/${id}`)}
      role="button"
      aria-label={`Explorar ${title}`}
    >
      <div className={styles.scanlines} />
      <div className={styles.rainbowSheen} />
      <div className={styles.glare} />

      <div className={styles.content}>
        <div className={styles.topRow}>
          <span className={styles.genreBadge}>{genre}</span>
          <span className={styles.duration}>⏱ {duration}</span>
        </div>

        <div className={styles.iconWrap}>
          <span className={styles.icon}>{icon}</span>
        </div>

        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{shortDescription}</p>

        <div className={styles.tags}>
          {tags.map((tag) => (
            <span key={tag} className={styles.tag}>{tag}</span>
          ))}
        </div>

        <div className={styles.bottom}>
          <RatingStars rating={rating} />
          <span className={styles.cta}>{isHovered ? 'Clique para jogar →' : 'Explorar'}</span>
        </div>
      </div>
    </div>
  )
}

export default HolographicCard
