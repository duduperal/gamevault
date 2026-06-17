import { useParams, useNavigate } from 'react-router-dom'
import { games } from '../../data/games'
import RatingStars from '../../components/RatingStars/RatingStars'
import styles from './GameDetail.module.css'

function GameDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const game = games.find((g) => g.id === Number(id))

  if (!game) {
    return (
      <div className={styles.notFound}>
        <h2 className={styles.notFoundTitle}>Jogo não encontrado</h2>
        <p className={styles.notFoundText}>
          O jogo que você procura não existe no nosso catálogo.
        </p>
        <button className={styles.backBtn} onClick={() => navigate('/catalog')}>
          ← Voltar ao Catálogo
        </button>
      </div>
    )
  }

  const { title, genre, platform, year, rating, developer, description, tags, coverGradient, icon, duration, color } = game

  const relatedGames = games
    .filter((g) => g.genre === genre && g.id !== game.id)
    .slice(0, 3)

  return (
    <div className={styles.page}>
      <div className={styles.hero} style={{ background: coverGradient }}>
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <button className={styles.backBtn} onClick={() => navigate(-1)}>
            ← Voltar
          </button>
          <div className={styles.heroBody}>
            <span className={styles.heroIcon}>{icon}</span>
            <div className={styles.heroInfo}>
              <div className={styles.heroBadges}>
                <span className={styles.badge} style={{ borderColor: color, color }}>{genre}</span>
                <span className={styles.badge}>{platform}</span>
                <span className={styles.badge}>{year}</span>
              </div>
              <h1 className={styles.heroTitle}>{title}</h1>
              <p className={styles.heroDeveloper}>por {developer}</p>
              <div className={styles.heroMeta}>
                <RatingStars rating={rating} />
                <span className={styles.heroDuration}>{duration} de jogo</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.layout}>
          <div className={styles.main}>
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Sobre o Jogo</h2>
              <p className={styles.description}>{description}</p>
            </section>

            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Tags</h2>
              <div className={styles.tags}>
                {tags.map((tag) => (
                  <span key={tag} className={styles.tag}>{tag}</span>
                ))}
              </div>
            </section>

            {relatedGames.length > 0 && (
              <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Jogos Relacionados</h2>
                <div className={styles.relatedGrid}>
                  {relatedGames.map((related) => (
                    <button
                      key={related.id}
                      className={styles.relatedCard}
                      onClick={() => navigate(`/game/${related.id}`)}
                      style={{ background: related.coverGradient }}
                    >
                      <span className={styles.relatedIcon}>{related.icon}</span>
                      <span className={styles.relatedTitle}>{related.title}</span>
                      <span className={styles.relatedRating}>★ {related.rating}</span>
                    </button>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className={styles.sidebar}>
            <div className={styles.infoCard}>
              <h3 className={styles.infoTitle}>Informações</h3>
              <dl className={styles.infoList}>
                <div className={styles.infoItem}>
                  <dt>Gênero</dt>
                  <dd>{genre}</dd>
                </div>
                <div className={styles.infoItem}>
                  <dt>Plataforma</dt>
                  <dd>{platform}</dd>
                </div>
                <div className={styles.infoItem}>
                  <dt>Desenvolvedor</dt>
                  <dd>{developer}</dd>
                </div>
                <div className={styles.infoItem}>
                  <dt>Lançamento</dt>
                  <dd>{year}</dd>
                </div>
                <div className={styles.infoItem}>
                  <dt>Duração</dt>
                  <dd>{duration}</dd>
                </div>
                <div className={styles.infoItem}>
                  <dt>Nota</dt>
                  <dd className={styles.ratingValue}>{rating.toFixed(1)} / 10</dd>
                </div>
              </dl>
            </div>

            <button
              className={styles.catalogBtn}
              onClick={() => navigate('/catalog')}
            >
              Ver Catálogo Completo
            </button>
          </aside>
        </div>
      </div>
    </div>
  )
}

export default GameDetail
