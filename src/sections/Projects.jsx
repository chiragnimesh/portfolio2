import { useRef, useCallback } from 'react'

const PROJECTS = [
  {
    name: 'AI ChatBot',
    desc: 'Intelligent chatbot querying 50k+ Jira data points using RAG architecture with Azure OpenAI and Qdrant vector database. Award-winning innovation delivering instant insights.',
    tech: ['RAG', 'Azure OpenAI', 'Qdrant', 'Spring Boot', 'React'],
    badge: 'PROD',
    badgeColor: 'green',
    icon: (
      <svg viewBox="0 0 24 24"><path d="M12 2a2 2 0 012 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 017 7h1a1 1 0 011 1v3a1 1 0 01-1 1h-1.27A7 7 0 0112 22a7 7 0 01-7.73-3H3a1 1 0 01-1-1v-3a1 1 0 011-1h1a7 7 0 017-7h1V5.73A2 2 0 0112 2zm-1 14a1.5 1.5 0 10-3 0 1.5 1.5 0 003 0zm5 0a1.5 1.5 0 10-3 0 1.5 1.5 0 003 0z" strokeWidth="0" fill="currentColor"/></svg>
    ),
  },
  {
    name: 'Admission Management System',
    desc: 'Full-stack admission portal with role-based access, real-time application tracking, and automated notification workflows for universities.',
    tech: ['React', 'Spring Boot', 'SQL', 'Hibernate', 'REST API'],
    badge: 'COMPLETE',
    badgeColor: 'amber',
    icon: (
      <svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 016.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" /></svg>
    ),
  },
  {
    name: 'Face & Plate Recognition Parking',
    desc: 'Automated parking management using facial recognition and license plate detection. Published in IEEE conference proceedings 2023.',
    tech: ['MATLAB', 'Image Processing', 'ML', 'IEEE Published'],
    badge: 'PUBLISHED',
    badgeColor: 'amber',
    icon: (
      <svg viewBox="0 0 24 24"><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" /><circle cx="12" cy="13" r="4" /></svg>
    ),
  },
]

export default function Projects() {
  const handleMouseMove = useCallback((e) => {
    const card = e.currentTarget.querySelector('.project-card-inner')
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((y - centerY) / centerY) * -8
    const rotateY = ((x - centerX) / centerX) * 8
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
  }, [])

  const handleMouseLeave = useCallback((e) => {
    const card = e.currentTarget.querySelector('.project-card-inner')
    card.style.transform = 'rotateX(0) rotateY(0)'
  }, [])

  return (
    <section className="section" id="projects">
      <div className="container">
        <h2 className="section-title">
          <span className="comment">// cat projects/*</span>
          Projects
        </h2>

        <div className="projects-grid">
          {PROJECTS.map((p, i) => (
            <div
              key={i}
              className="project-card"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <div className="project-card-inner">
                <div className="project-header">
                  <div className="project-dots">
                    <span className="dot-red"></span>
                    <span className="dot-yellow"></span>
                    <span className="dot-green"></span>
                  </div>
                  <span className={`project-badge`} style={{
                    color: p.badgeColor === 'amber' ? 'var(--amber)' : 'var(--green)',
                    background: p.badgeColor === 'amber' ? 'var(--amber-subtle)' : 'var(--green-subtle)',
                    borderColor: p.badgeColor === 'amber' ? 'var(--amber-dim)' : 'var(--green-dim)',
                  }}>
                    {p.badge}
                  </span>
                </div>
                <div className="project-body">
                  <div className="project-icon" style={{
                    color: i === 0 ? 'var(--green)' : 'var(--amber)',
                    background: i === 0 ? 'var(--green-subtle)' : 'var(--amber-subtle)',
                  }}>
                    {p.icon}
                  </div>
                  <div className="project-name">{p.name}</div>
                  <div className="project-desc">{p.desc}</div>
                  <div className="project-tech">
                    {p.tech.map((t, j) => <span key={j}>{t}</span>)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
