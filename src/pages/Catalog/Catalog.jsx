import { useState } from 'react'
import { games, genres } from '../../data/games'
import GameCard from '../../components/GameCard/GameCard'
import SearchBar from '../../components/SearchBar/SearchBar'
import GenreFilter from '../../components/GenreFilter/GenreFilter'
import styles from './Catalog.module.css'

function Catalog() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('Todos')

  const filteredGames = games.filter((game) => {
    const matchesSearch =
      game.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      game.developer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      game.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesGenre = selectedGenre === 'Todos' || game.genre === selectedGenre

    return matchesSearch && matchesGenre
  })

  function handleClearFilters() {
    setSearchTerm('')
    setSelectedGenre('Todos')
  }

  const hasActiveFilters = searchTerm !== '' || selectedGenre !== 'Todos'

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h1 className={styles.title}>Catálogo de Jogos</h1>
          <p className={styles.subtitle}>
            {filteredGames.length} {filteredGames.length === 1 ? 'jogo encontrado' : 'jogos encontrados'}
          </p>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.filters}>
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Buscar por título, desenvolvedor ou tag..."
          />
          <GenreFilter
            genres={genres}
            selectedGenre={selectedGenre}
            onGenreChange={setSelectedGenre}
          />
          {hasActiveFilters && (
            <button className={styles.clearBtn} onClick={handleClearFilters}>
              ✕ Limpar filtros
            </button>
          )}
        </div>

        {filteredGames.length > 0 ? (
          <div className={styles.grid}>
            {filteredGames.map((game) => (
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
        ) : (
          <div className={styles.empty}>
            <h3 className={styles.emptyTitle}>Nenhum jogo encontrado</h3>
            <p className={styles.emptyText}>
              Tente outros termos de busca ou remova os filtros ativos.
            </p>
            <button className={styles.emptyBtn} onClick={handleClearFilters}>
              Limpar filtros
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Catalog
