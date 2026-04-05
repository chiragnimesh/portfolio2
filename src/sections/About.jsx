import TerminalWindow from '../components/TerminalWindow'

const BADGES = [
  { label: 'Java', color: 'green', d: '0s' },
  { label: 'Spring Boot', color: 'green', d: '0.3s' },
  { label: 'Quarkus', color: 'amber', d: '0.6s' },
  { label: 'React', color: 'green', d: '0.9s' },
  { label: 'GraphQL', color: 'amber', d: '1.2s' },
  { label: 'RAG', color: 'green', d: '1.5s' },
  { label: 'Microservices', color: 'amber', d: '1.8s' },
  { label: 'REST APIs', color: 'green', d: '2.1s' },
]

const PACKAGE_JSON = `{
  "name": "@chirag/portfolio",
  "version": "2.0.0",
  "role": "Backend Developer",
  "experience": "2+ years",
  "company": "Capgemini",
  "dependencies": {
    "java": "17+",
    "spring-boot": "3.x",
    "quarkus": "latest",
    "react": "^18.0.0",
    "graphql": "^16.0.0",
    "azure-openai": "1.x"
  },
  "scripts": {
    "build": "mvn clean install",
    "deploy": "kubectl apply -f k8s/"
  }
}`

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <h2 className="section-title">
          <span className="comment">// who am i</span>
          About
        </h2>

        <div className="about-grid">
          <div className="about-terminal">
            <TerminalWindow title="cat package.json">
              <pre style={{ color: 'var(--green)', fontSize: '0.78rem', lineHeight: '1.7', whiteSpace: 'pre-wrap' }}>
                <code>{PACKAGE_JSON}</code>
              </pre>
            </TerminalWindow>
          </div>

          <div className="about-bio">
            <h3>&gt; whoami</h3>
            <p>
              Software Engineer with <span className="highlight">2+ years</span> of experience
              building scalable microservices and AI-powered systems at{' '}
              <span className="highlight">Capgemini</span> for{' '}
              <span className="highlight">Comcast</span>.
            </p>
            <p>
              I specialize in designing high-performance backend architectures using Java,
              Spring Boot, and Quarkus — and bringing them to life with modern frontend
              technologies like React. Currently building intelligent systems powered by{' '}
              <span className="highlight">RAG, Azure OpenAI, and Qdrant</span>.
            </p>

            <div className="badge-orbit">
              {BADGES.map((b, i) => (
                <span
                  key={i}
                  className={`badge ${b.color === 'amber' ? 'amber' : ''}`}
                  style={{ '--d': b.d }}
                >
                  {b.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
