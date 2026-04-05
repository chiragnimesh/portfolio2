const ACHIEVEMENTS = [
  {
    title: 'IEEE Publication',
    desc: 'Published research paper in IEEE Conference 2023 — Face & Plate Recognition',
    icon: (
      <svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 016.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" /></svg>
    ),
  },
  {
    title: 'Innovative Idea Winner',
    desc: 'Won the Innovative Idea Award at Capgemini for the AI ChatBot project',
    icon: (
      <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
    ),
  },
  {
    title: 'Cisco Cyber Security',
    desc: 'Certified in Cisco Cybersecurity Essentials — network security fundamentals',
    icon: (
      <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
    ),
  },
  {
    title: 'AWS Academy AI',
    desc: 'AWS Academy Machine Learning Foundations & AI certification',
    icon: (
      <svg viewBox="0 0 24 24"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09zM12 15l-3-3a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 01-4 2z" /><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" /></svg>
    ),
  },
  {
    title: 'Coursera Java',
    desc: 'Object-Oriented Programming with Java specialization — Duke University',
    icon: (
      <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" /></svg>
    ),
  },
]

export default function Achievements() {
  return (
    <section className="section" id="achievements">
      <div className="container">
        <h2 className="section-title">
          <span className="comment">// cat ~/.achievements</span>
          Achievements
        </h2>

        <div className="achievements-grid">
          {ACHIEVEMENTS.map((a, i) => (
            <div className="trophy-card" key={i}>
              <div className="trophy-icon">{a.icon}</div>
              <div className="trophy-title">{a.title}</div>
              <div className="trophy-desc">{a.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
