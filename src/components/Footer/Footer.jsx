import styles from './Footer.module.css'

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logo}>🎮 GameVault</span>
          <p className={styles.tagline}>Sua biblioteca definitiva de jogos incríveis.</p>
        </div>

        <div className={styles.info}>
          <p className={styles.discipline}>Linguagem de Programação para Internet</p>
          <p className={styles.teacher}>Prof. Dr. Camilo Barreto — UNIUBE</p>
          <div className={styles.members}>
            <span>Jose Eduardo Goulart Peral</span>
            <span>João Pedro Santos Alves</span>
            <span>Cauã Pereira da Silva</span>
          </div>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>© 2026 GameVault — Trabalho Final · React + Vite + JavaScript</p>
      </div>
    </footer>
  )
}

export default Footer
