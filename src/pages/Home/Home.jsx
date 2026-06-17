import { useNavigate } from 'react-router-dom'
import { games } from '../../data/games'
import HolographicCard from '../../components/HolographicCard/HolographicCard'
import GameCard from '../../components/GameCard/GameCard'
import styles from './Home.module.css'

const featuredGames = games.filter((g) => g.featured)
const topRated = games.filter((g) => !g.featured).sort((a, b) => b.rating - a.rating).slice(0, 4)

function Home() {
  const navigate = useNavigate()

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.heroEyebrow}>✦ Sua Biblioteca Definitiva</p>
          <h1 className={styles.heroTitle}>
            Descubra os melhores<br />
            <span className={styles.heroAccent}>jogos do universo</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Explore um catálogo cuidadosamente curado com os títulos mais épicos,
            filtre por gênero, conheça cada detalhe e mergulhe em mundos incríveis.
          </p>
          <div className={styles.heroActions}>
            <button
              className={styles.btnPrimary}
              onClick={() => navigate('/catalog')}
            >
              Explorar Catálogo
            </button>
            <button
              className={styles.btnSecondary}
              onClick={() => navigate('/about')}
            >
              Sobre o GameVault
            </button>
          </div>

          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>12</span>
              <span className={styles.statLabel}>Jogos</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNumber}>8</span>
              <span className={styles.statLabel}>Gêneros</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNumber}>9.5</span>
              <span className={styles.statLabel}>Nota Máx.</span>
            </div>
          </div>
        </div>

        <div className={styles.heroBg}>
          <div className={styles.glowOrb1} />
          <div className={styles.glowOrb2} />
          <div className={styles.glowOrb3} />
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.sectionAccent}>✦</span> Em Destaque
          </h2>
          <p className={styles.sectionSubtitle}>
            Passe o mouse sobre os cards para ver o efeito holográfico
          </p>
        </div>
        <div className={styles.holographicGrid}>
          {featuredGames.map((game) => (
            <HolographicCard key={game.id} game={game} />
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.sectionAccent}>★</span> Mais Bem Avaliados
          </h2>
          <button className={styles.seeAll} onClick={() => navigate('/catalog')}>
            Ver todos →
          </button>
        </div>
        <div className={styles.gameGrid}>
          {topRated.map((game) => (
            <GameCard
              key={game.id}
              id={game.id}
              title={game.title}
              genre={game.genre}
              rating={game.rating}
              coverGradient={game.coverGradient}
              icon={game.icon}
              shortDescription={game.shortDescription}
              developer={game.developer}
              year={game.year}
            />
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
