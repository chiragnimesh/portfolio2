import { useMemo } from 'react'
import TerminalWindow from '../components/TerminalWindow'
import { useTypewriter } from '../hooks/useTypewriter'

const LINES = [
  { type: 'cmd', text: '> Chirag init --role="Backend Developer"' },
  { type: 'output', text: '', instant: true },
  { type: 'output', text: '  ✔ Java', instant: false },
  { type: 'output', text: '  ✔ Spring Boot', instant: false },
  { type: 'output', text: '  ✔ Quarkus', instant: false },
  { type: 'output', text: '  ✔ React', instant: false },
  { type: 'output', text: '  ✔ RAG', instant: false },
  { type: 'output', text: '', instant: true },
  { type: 'success', text: '→ Portfolio initialized successfully.' },
]

const CODE_SNIPPETS = [
  { code: 'const server = express()', x: '8%', y: '15%', rot: '-3deg', dur: '14s', delay: '0s' },
  { code: '@RestController', x: '75%', y: '20%', rot: '2deg', dur: '11s', delay: '2s' },
  { code: 'SELECT * FROM skills', x: '12%', y: '70%', rot: '-1deg', dur: '16s', delay: '1s' },
  { code: 'import { useState }', x: '70%', y: '75%', rot: '3deg', dur: '13s', delay: '3s' },
  { code: 'docker-compose up -d', x: '85%', y: '45%', rot: '-2deg', dur: '12s', delay: '0.5s' },
  { code: 'git push origin main', x: '5%', y: '42%', rot: '1deg', dur: '15s', delay: '1.5s' },
  { code: '@Autowired', x: '60%', y: '10%', rot: '-4deg', dur: '10s', delay: '2.5s' },
  { code: 'npm run build', x: '30%', y: '85%', rot: '2deg', dur: '17s', delay: '0.8s' },
]

export default function Hero() {
  const { displayed, done, currentLine } = useTypewriter(LINES, {
    typeSpeed: 35,
    lineDelay: 120,
    startDelay: 800,
  })

  return (
    <section className="hero" id="hero">
      {CODE_SNIPPETS.map((s, i) => (
        <div
          key={i}
          className="float-code"
          style={{ left: s.x, top: s.y, '--rot': s.rot, '--dur': s.dur, '--delay': s.delay }}
        >
          {s.code}
        </div>
      ))}

      <div className="hero-inner">
        <TerminalWindow title="chirag@portfolio ~ /">
          {displayed.map((line, i) => (
            <div key={i} className={`terminal-line ${line.type}`}>
              {line.type === 'cmd' && <span className="prompt">$ </span>}
              {line.text}
              {i === currentLine && !done && <span className="terminal-cursor" />}
            </div>
          ))}
          {done && (
            <div className="terminal-line cmd">
              <span className="prompt">$ </span>
              <span className="terminal-cursor" />
            </div>
          )}
        </TerminalWindow>

        <div className="hero-ctas">
          <a href="#projects" className="cta cta-primary">[ View My Work ]</a>
          <a href="#contact" className="cta cta-secondary">[ Contact Me ]</a>
        </div>
      </div>
    </section>
  )
}
