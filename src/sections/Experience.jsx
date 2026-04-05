const COMMITS = [
  {
    hash: 'a3f92c1',
    branch: 'main',
    title: 'Capgemini @ Comcast',
    role: 'Backend Developer',
    date: 'Oct 2024 — Present',
    details: [
      'Architected 10+ microservices handling high-volume workloads',
      'Built GraphQL Apollo Federation gateway for unified API layer',
      'Developed AI ChatBot using RAG + Azure OpenAI + Qdrant vector DB',
      'Achieved 60–70% productivity boost through intelligent automation',
      'Implemented event-driven architectures with Kafka and RabbitMQ',
      'Conducted code reviews and mentored junior developers',
    ],
  },
  {
    hash: 'b17dc44',
    branch: 'develop',
    title: 'Capgemini',
    role: 'Full Stack Developer',
    date: 'Feb 2024 — Oct 2024',
    details: [
      'Built responsive UIs with React.js and modern component patterns',
      'Developed REST APIs with Spring Boot and Hibernate ORM',
      'Optimized data processing using Java Stream API',
      'Integrated third-party services and payment gateways',
      'Wrote unit and integration tests with JUnit and Mockito',
    ],
  },
]

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <h2 className="section-title">
          <span className="comment">// git log --oneline</span>
          Experience
        </h2>

        <div className="git-log">
          {COMMITS.map((commit, i) => (
            <div className="commit" key={commit.hash}>
              <div className="commit-dot" />
              <div className="commit-hash">{commit.hash}</div>
              <div className="commit-title">{commit.title}</div>
              <div className="commit-meta">
                {commit.role} · {commit.date} · branch: {commit.branch}
              </div>
              <div className="commit-details">
                <ul>
                  {commit.details.map((d, j) => (
                    <li key={j}>{d}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
