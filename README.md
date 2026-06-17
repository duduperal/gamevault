# GameVault

## Integrantes do Grupo

| Nome | RA |
|------|----|
| Jose Eduardo Goulart Peral | 5165915 |
| João Pedro Santos Alves | 5167100 |
| Cauã Pereira da Silva | 5162982 |

---

## Título do Projeto

**GameVault** — Biblioteca Digital de Jogos

## Descrição do Projeto

GameVault é uma aplicação frontend SPA (Single Page Application) que funciona como uma biblioteca/catálogo digital de jogos. O usuário pode explorar títulos em destaque com cards holográficos interativos, filtrar jogos por gênero e nome no catálogo, visualizar detalhes completos de cada jogo e conhecer a equipe e as tecnologias do projeto.

## Tema Escolhido

**Biblioteca de Games** — Catálogo interativo de jogos com design dark gaming, cards holográficos e experiência visual premium.

## Tecnologias Utilizadas

- **React 18** — Biblioteca de UI
- **Vite 5** — Build tool e servidor de desenvolvimento
- **React Router DOM 6** — Roteamento SPA
- **CSS Modules** — Estilização escopada por componente
- **JavaScript ES6+** — Linguagem principal
- **Google Fonts** — Rajdhani (títulos) + Inter (corpo)

## Principais Funcionalidades

- Página Home com hero animado, cards holográficos em destaque e grade de jogos bem avaliados
- Catálogo completo com busca por texto (título/desenvolvedor/tags) e filtro por gênero
- Lift State Up: estado de busca e filtro gerenciado na página Catalog e compartilhado entre SearchBar e GenreFilter
- Página de detalhes de cada jogo com informações completas, tags e jogos relacionados
- Renderização condicional: estado vazio no catálogo e página "não encontrado" no GameDetail
- Componente criativo HolographicCard com efeito 3D holográfico que reage ao mouse
- Navegação com NavLink (highlight de página ativa) e useNavigate (botões e cards)
- Página Sobre com features, stack de tecnologias e perfis da equipe

## Componentes Próprios

1. `Navbar` — Barra de navegação com NavLink e highlight ativo
2. `GameCard` — Card de jogo com props desestruturadas e useNavigate
3. `SearchBar` — Campo de busca com props desestruturadas (Lift State Up)
4. `GenreFilter` — Filtro de gêneros com props desestruturadas (Lift State Up)
5. `HolographicCard` — **Componente criativo** com efeito holográfico 3D
6. `RatingStars` — Exibição de nota em estrelas com props desestruturadas
7. `Footer` — Rodapé com info do grupo

## Passos para Instalação

```bash
# Clone o repositório
git clone <link-do-repositorio>

# Entre na pasta do projeto
cd gamevault

# Instale as dependências
npm install
```

## Passos para Execução

```bash
# Inicie o servidor de desenvolvimento
npm run dev
```

Acesse [http://localhost:5173](http://localhost:5173) no navegador.

Para build de produção:
```bash
npm run build
npm run preview
```

## Link do Repositório no GitHub

> Adicionar o link do repositório aqui após o push.

---

## Componente Criativo: HolographicCard

**Arquivo:** `src/components/HolographicCard/HolographicCard.jsx`

### Descrição

O `HolographicCard` é um card de jogo com efeito holográfico 3D interativo, inspirado nas cartas colecionáveis físicas com acabamento holográfico (como as cartas Pokémon raras).

### Como Funciona

1. **Rastreamento do mouse** — O evento `onMouseMove` captura a posição do cursor dentro do card e calcula a inclinação 3D usando a distância do centro do elemento.

2. **Rotação 3D** — A posição do mouse é convertida em ângulos de rotação (rotateX, rotateY) aplicados via `transform` com `perspective(900px)`, criando profundidade real.

3. **Brilho radial dinâmico** — Uma camada com `radial-gradient` tem sua posição atualizada via CSS custom properties (`--glare-x`, `--glare-y`) para simular o reflexo de luz seguindo o ponteiro.

4. **Arco-íris deslizante** — No hover, uma animação CSS faz um gradiente multicolorido deslizar pela superfície do card, replicando o efeito iridescente de hologramas físicos.

5. **Interação de clique** — Ao clicar no card, `useNavigate` redireciona para a página de detalhes do jogo.

### Tecnologias Utilizadas no Componente

- `useState` — estados de rotação, posição do brilho e hover
- `useRef` — referência ao elemento DOM para cálculo de posição relativa
- `useNavigate` — navegação programática ao clicar
- CSS custom properties dinâmicas via `style={{}}` inline
- `@keyframes` CSS para animação do arco-íris
- CSS Modules para isolamento de estilos
- `transform-style: preserve-3d` para efeito de profundidade real

### Por que é Criativo e Não Usual

Não é um botão, card simples, barra de navegação ou componente genérico. É uma experiência visual e interativa autoral que combina física de rotação 3D calculada em JavaScript com efeitos ópticos replicando um material físico (holograma), criando uma interação que o usuário naturalmente quer explorar.
