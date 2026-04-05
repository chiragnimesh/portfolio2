const CLUSTERS = [
  {
    title: 'Languages',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
      </svg>
    ),
    skills: ['Java', 'JavaScript', 'SQL', 'TypeScript'],
  },
  {
    title: 'Frameworks',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
    skills: ['Spring Boot', 'Quarkus', 'Hibernate', 'React', 'GraphQL', 'Apollo Federation'],
  },
  {
    title: 'AI / GenAI',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2a4 4 0 014 4c0 1.5-.8 2.8-2 3.4V11h3a3 3 0 013 3v1.6A4 4 0 0118 22a4 4 0 01-2-7.4V14a1 1 0 00-1-1h-6a1 1 0 00-1 1v.6A4 4 0 016 22a4 4 0 01-2-7.4V14a3 3 0 013-3h3V9.4A4 4 0 018 6a4 4 0 014-4z" />
      </svg>
    ),
    skills: ['RAG', 'Azure OpenAI', 'Qdrant', 'LLMs', 'Embeddings', 'Prompt Engineering'],
  },
  {
    title: 'Tools',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    skills: ['Git', 'Maven', 'Docker', 'Postman', 'SonarQube', 'Jenkins'],
  },
]

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <h2 className="section-title">
          <span className="comment">// ls dependencies/</span>
          Skills
        </h2>

        <div className="skills-grid">
          {CLUSTERS.map((cluster, i) => (
            <div className="skill-cluster" key={i}>
              <div className="cluster-icon">{cluster.icon}</div>
              <div className="cluster-title">{cluster.title}</div>
              <div className="skill-nodes">
                {cluster.skills.map((skill, j) => (
                  <span className="skill-node" key={j}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
