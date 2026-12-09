import { useEffect, useRef, useState } from "react";
import { categories } from "./categories.jsx";

function Header({ theme, onToggleTheme }) {
  return (
    <>
      <header className="masthead">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            Σ*
          </span>
          <span>Regex em foco</span>
        </div>
        <div className="masthead-tools">
          <button
            className="theme-toggle"
            type="button"
            aria-label={`Ativar modo ${theme === "dark" ? "claro" : "escuro"}`}
            aria-pressed={theme === "light"}
            onClick={onToggleTheme}
          >
            <span className="theme-icon" aria-hidden="true">
              {theme === "dark" ? "☼" : "☾"}
            </span>
            <span>{theme === "dark" ? "Modo claro" : "Modo escuro"}</span>
          </button>
          <div className="session-tag">APRESENTAÇÃO · COMPILADORES</div>
        </div>
      </header>

      <section className="intro" aria-labelledby="page-title">
        <p className="eyebrow">Laboratório de linguagens formais</p>
        <h1 id="page-title">
          Padrões que
          <br />
          reconhecem padrões.
        </h1>
        <p className="intro-copy">
          Explore como uma <strong>expressão regular</strong> descreve uma
          linguagem e como um <strong>autômato finito</strong> pode reconhecer
          suas cadeias. Escolha um exemplo e teste uma entrada.
        </p>
      </section>
    </>
  );
}

function CategoryTabs({ activeIndex, onSelect }) {
  const tabRefs = useRef([]);

  function handleKeyDown(event) {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();

    const nextIndex =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? categories.length - 1
          : (activeIndex +
              (event.key === "ArrowRight" ? 1 : categories.length - 1)) %
            categories.length;

    onSelect(nextIndex);
    tabRefs.current[nextIndex].focus();
  }

  return (
    <nav className="tabs-wrap" aria-label="Categorias de expressões regulares">
      <div
        className="tabs"
        role="tablist"
        aria-label="Exemplos de regex"
        onKeyDown={handleKeyDown}
      >
        {categories.map((category, index) => (
          <button
            className="tab"
            id={`tab-${category.id}`}
            key={category.id}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
            type="button"
            role="tab"
            aria-label={`Exemplo 0${index + 1}: ${category.name}`}
            aria-controls="panel-content"
            aria-selected={index === activeIndex}
            tabIndex={index === activeIndex ? 0 : -1}
            onClick={() => onSelect(index)}
          >
            <span className="tab-index">0{index + 1}</span> {category.name}
          </button>
        ))}
      </div>
    </nav>
  );
}

function RegexCard({ category }) {
  return (
    <section className="card regex-card" aria-labelledby="regex-heading">
      <div className="card-heading">
        <h3 id="regex-heading">Expressão regular</h3>
        <span className="mini-label">Notação formal</span>
      </div>
      <code className="regex-display">{category.regex}</code>
      <p className="regex-explanation">{category.explanation}</p>
    </section>
  );
}

function InputCard({ category, value, onChange }) {
  const isValid = new RegExp(category.regex).test(value);

  return (
    <section className="card input-card" aria-labelledby="input-heading">
      <div className="card-heading">
        <h3 id="input-heading">Teste de linguagem</h3>
        <span className="mini-label">Validação ao vivo</span>
      </div>
      <div className="input-area">
        <label className="input-label" htmlFor="entry">
          Digite uma cadeia para testar
        </label>
        <div className="input-row">
          <input
            className="entry"
            id="entry"
            type="text"
            autoComplete="off"
            spellCheck="false"
            aria-invalid={!isValid}
            aria-describedby="status-message"
            value={value}
            onChange={(event) => onChange(event.target.value)}
          />
          <button className="try-button" type="button">
            Testar entrada
          </button>
        </div>
      </div>
      <div
        className="status"
        data-valid={isValid}
        role="status"
        aria-live="polite"
      >
        <span className="status-icon" aria-hidden="true">
          {isValid ? "✓" : "×"}
        </span>
        <div>
          <strong>{isValid ? "Entrada aceita" : "Entrada rejeitada"}</strong>
          <p id="status-message">
            {isValid
              ? `A cadeia pertence à linguagem L_${category.id}.`
              : `Esta cadeia não pertence à linguagem L_${category.id}. ${category.invalidHint}`}
          </p>
        </div>
      </div>
      <div className="examples" aria-label="Exemplos para testar">
        <span className="examples-label">Tente também:</span>
        <button
          className="example-button"
          type="button"
          onClick={() => onChange(category.valid)}
        >
          ✓ {category.valid}
        </button>
        <button
          className="example-button"
          type="button"
          onClick={() => onChange(category.invalid)}
        >
          × {category.invalid}
        </button>
      </div>
    </section>
  );
}

function Automaton({ category }) {
  const markerId = `arrow-${category.id}`;
  const startMarkerId = `start-${markerId}`;
  const firstNode = category.graph.nodes[0];

  return (
    <section className="card automaton-card" aria-labelledby="automaton-heading">
      <div className="automaton-header">
        <div>
          <h3 id="automaton-heading">Autômato da linguagem</h3>
          <p>Comece no estado inicial e siga as transições conforme os símbolos da entrada.</p>
        </div>
        <span className="automaton-tag">AUTÔMATO FINITO</span>
      </div>
      <div className="automaton-scroll">
        <svg
          className="automaton-svg"
          viewBox="0 0 1120 260"
          role="img"
          aria-label={`Autômato finito esquemático para ${category.name}`}
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <marker
              id={markerId}
              markerWidth="9"
              markerHeight="9"
              refX="8"
              refY="4.5"
              orient="auto"
              markerUnits="strokeWidth"
            >
              <path d="M0,0 L9,4.5 L0,9 z" fill="#8d9cb2" />
            </marker>
            <marker
              id={startMarkerId}
              markerWidth="9"
              markerHeight="9"
              refX="8"
              refY="4.5"
              orient="auto"
              markerUnits="strokeWidth"
            >
              <path d="M0,0 L9,4.5 L0,9 z" fill="#75e0c1" />
            </marker>
          </defs>
          <path
            className="start-line"
            d={`M ${Math.max(14, firstNode.x - 75)} ${firstNode.y} L ${firstNode.x - 25} ${firstNode.y}`}
            markerEnd={`url(#${startMarkerId})`}
          />
          {category.graph.edges.map((edge, index) => (
            <g key={`${edge.from}-${edge.to}-${index}`}>
              <path
                className="edge"
                d={edge.d}
                markerEnd={`url(#${markerId})`}
              />
              <text className="edge-label" x={edge.x} y={edge.y}>
                {edge.label}
              </text>
            </g>
          ))}
          {category.graph.nodes.map((node) => (
            <g key={node.id}>
              <circle
                className={`node${node.accept ? " accept" : ""}`}
                cx={node.x}
                cy={node.y}
                r="20"
              />
              {node.accept && (
                <circle
                  className="node accept"
                  cx={node.x}
                  cy={node.y}
                  r="14"
                />
              )}
              <text className="node-label" x={node.x} y={node.y}>
                {node.id}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <p className="automaton-note">
        Estados com borda dupla são finais. Rótulos como{" "}
        <code>\d{"{2}"}</code> resumem cadeias de transições equivalentes para
        facilitar a leitura no telão.
      </p>
    </section>
  );
}

function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [entry, setEntry] = useState(categories[0].invalid);
  const [theme, setTheme] = useState("dark");
  const category = categories[activeIndex];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function selectCategory(index) {
    setActiveIndex(index);
    setEntry(categories[index].invalid);
  }

  return (
    <div className="shell">
      <Header
        theme={theme}
        onToggleTheme={() =>
          setTheme((currentTheme) =>
            currentTheme === "dark" ? "light" : "dark",
          )
        }
      />
      <CategoryTabs activeIndex={activeIndex} onSelect={selectCategory} />

      <main>
        <div
          id="panel-content"
          role="tabpanel"
          aria-labelledby={`tab-${category.id}`}
        >
          <section className="category-heading" aria-live="polite">
            <div>
              <p className="category-kicker">
                Exemplo 0{activeIndex + 1} · Linguagem regular
              </p>
              <h2>{category.name}</h2>
            </div>
            <p className="category-description">{category.description}</p>
          </section>

          <div className="top-grid">
            <RegexCard category={category} />
            <InputCard
              category={category}
              value={entry}
              onChange={setEntry}
            />
          </div>

          <Automaton category={category} />

          <aside className="language-note">
            <span className="symbol" aria-hidden="true">
              L
            </span>
            <span>{category.language}</span>
          </aside>
        </div>
      </main>

      <footer>
        <span>
          Regex descrevem padrões; autômatos finitos reconhecem linguagens
          regulares.
        </span>
        <span>DEMONSTRAÇÃO INTERATIVA · 6 EXEMPLOS</span>
      </footer>
    </div>
  );
}

export default App;
