import { useNavigate } from 'react-router-dom'
import styles from './About.module.css'

const features = [
  { label: '01', title: 'Catálogo Rico', description: 'Mais de 12 jogos cuidadosamente selecionados dos gêneros mais populares do mercado.' },
  { label: '02', title: 'Busca Inteligente', description: 'Filtre por gênero, busque por título, desenvolvedor ou tags para encontrar o jogo perfeito.' },
  { label: '03', title: 'Cards Holográficos', description: 'Visualize jogos em destaque com cards holográficos interativos que respondem ao seu mouse.' },
  { label: '04', title: 'Avaliações', description: 'Cada jogo conta com nota, duração estimada, plataformas compatíveis e muito mais.' },
  { label: '05', title: 'SPA Moderna', description: 'Aplicação de página única construída com React + Vite para uma experiência fluida e rápida.' },
  { label: '06', title: 'UI/UX Premium', description: 'Design dark com efeitos visuais, tipografia cuidada e animações que encantam.' },
]

const team = [
  { name: 'Jose Eduardo Goulart Peral', role: 'Desenvolvedor Frontend' },
  { name: 'João Pedro Santos Alves', role: 'Desenvolvedor Frontend' },
  { name: 'Cauã Pereira da Silva', role: 'Desenvolvedor Frontend' },
]

const techStack = [
  { name: 'React 18', abbr: 'Re', desc: 'Biblioteca de UI' },
  { name: 'Vite 5', abbr: 'Vi', desc: 'Build tool' },
  { name: 'React Router DOM', abbr: 'RR', desc: 'Roteamento SPA' },
  { name: 'CSS Modules', abbr: 'CS', desc: 'Estilização' },
  { name: 'JavaScript ES6+', abbr: 'JS', desc: 'Linguagem' },
]

function About() {
  const navigate = useNavigate()

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <div className={styles.orb1} />
          <div className={styles.orb2} />
        </div>
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>✦ Sobre a Plataforma</p>
          <h1 className={styles.heroTitle}>
            O que é o <span className={styles.accent}>GameVault</span>?
          </h1>
          <p className={styles.heroText}>
            GameVault é uma biblioteca digital de jogos desenvolvida como projeto final da disciplina
            <strong> Linguagem de Programação para Internet</strong> na UNIUBE.
            A plataforma demonstra o uso avançado de React, componentes reutilizáveis,
            roteamento SPA, Lift State Up, CSS Modules e criatividade na interface.
          </p>
          <button className={styles.ctaBtn} onClick={() => navigate('/catalog')}>
            Explorar os Jogos →
          </button>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Funcionalidades</h2>
          <div className={styles.featuresGrid}>
            {features.map(({ label, title, description }) => (
              <div key={title} className={styles.featureCard}>
                <span className={styles.featureLabel}>{label}</span>
                <h3 className={styles.featureTitle}>{title}</h3>
                <p className={styles.featureText}>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Tecnologias Utilizadas</h2>
          <div className={styles.techGrid}>
            {techStack.map(({ name, abbr, desc }) => (
              <div key={name} className={styles.techCard}>
                <span className={styles.techAbbr}>{abbr}</span>
                <span className={styles.techName}>{name}</span>
                <span className={styles.techDesc}>{desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Equipe de Desenvolvimento</h2>
          <p className={styles.teamSubtitle}>
            Trabalho Final · Prof. Dr. Camilo Barreto · UNIUBE · 2026
          </p>
          <div className={styles.teamGrid}>
            {team.map(({ name, role }, index) => (
              <div key={name} className={styles.memberCard}>
                <div className={styles.memberAvatar}>
                  {name.charAt(0).toUpperCase()}
                </div>
                <h3 className={styles.memberName}>{name}</h3>
                <p className={styles.memberRole}>{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.componentSection}>
        <div className={styles.container}>
          <div className={styles.componentCard}>
            <h2 className={styles.componentTitle}>Componente Criativo: HolographicCard</h2>
            <p className={styles.componentText}>
              O <strong>HolographicCard</strong> é o componente criativo e autoral do projeto.
              Ele rastreia a posição do mouse em tempo real usando o evento <code>onMouseMove</code>,
              calculando o ângulo de rotação 3D (rotateX / rotateY via perspectiva CSS) e
              a posição de um gradiente de brilho radial que segue o cursor — simulando o
              efeito holográfico de cartas colecionáveis físicas.
            </p>
            <p className={styles.componentText}>
              Ao passar o mouse, o card inclina em 3D, o arco-íris desliza animadamente pela superfície
              e um reflexo brilhante segue o ponteiro. Ao clicar, navega para a página de detalhes do jogo.
              Tudo construído com React hooks (<code>useState</code>, <code>useRef</code>), CSS custom
              properties dinâmicas e animações puras em CSS Modules.
            </p>
            <button className={styles.tryBtn} onClick={() => navigate('/')}>
              Ver na Home →
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
