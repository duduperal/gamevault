import styles from './SearchBar.module.css'

function SearchBar({ value, onChange, placeholder }) {
  return (
    <div className={styles.wrapper}>
      <input
        type="text"
        className={styles.input}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder || 'Buscar jogos...'}
        aria-label="Buscar jogos"
      />
      {value && (
        <button className={styles.clear} onClick={() => onChange('')} aria-label="Limpar busca">
          ✕
        </button>
      )}
    </div>
  )
}

export default SearchBar
