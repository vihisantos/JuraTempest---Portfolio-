import { useState } from 'react'
import WorldScene from './WorldScene'

function App() {
  const [hasEnteredWorld, setHasEnteredWorld] = useState(false)

  if (hasEnteredWorld) {
    return <WorldScene onReturn={() => setHasEnteredWorld(false)} />
  }

  return (
    <main className="experience">
      <div className="sky" aria-hidden="true">
        <div className="stars" />
        <div className="moon" />
        <div className="mountain mountain--far" />
        <div className="mountain mountain--near" />
        <div className="world-silhouette">
          <span className="world-silhouette__tower" />
          <span className="world-silhouette__roof" />
          <span className="world-silhouette__keep" />
        </div>
      </div>

      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="JuraTempest início">
          <span className="wordmark__mark">J</span>
          <span>JURATEMPEST</span>
        </a>
        <span className="topbar__edition">AN ISOMETRIC PORTFOLIO RPG</span>
      </header>

      <section className="title-screen" id="home" aria-labelledby="game-title">
        <p className="eyebrow">UMA JORNADA ALÉM DO COMUM</p>
        <h1 id="game-title">
          <span className="title-screen__name">TEMPEST</span>
          <span className="title-screen__subtitle">ANOTHER WORLD</span>
        </h1>
        <p className="title-screen__description">
          Um mundo, muitas histórias e uma jornada feita de criatividade,
          tecnologia e descobertas.
        </p>
        <button
          className="start-button"
          onClick={() => setHasEnteredWorld(true)}
          type="button"
        >
          <span className="start-button__icon" aria-hidden="true">▶</span>
          INICIAR JORNADA
        </button>
        <p className="title-screen__hint">APERTE PARA EXPLORAR</p>
        <div className="title-screen__scroll" aria-hidden="true">⌄</div>
      </section>

      <footer className="footer">
        <span>© {new Date().getFullYear()} JURATEMPEST</span>
        <span>FEITO COM IMAGINAÇÃO & CÓDIGO</span>
      </footer>
    </main>
  )
}

export default App
