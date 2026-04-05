export default function TerminalWindow({ title = 'terminal', children, className = '' }) {
  return (
    <div className={`terminal ${className}`}>
      <div className="terminal-header">
        <div className="terminal-dots">
          <span className="dot-red"></span>
          <span className="dot-yellow"></span>
          <span className="dot-green"></span>
        </div>
        <span className="terminal-title">{title}</span>
        <div className="terminal-dots" style={{ visibility: 'hidden' }}>
          <span></span><span></span><span></span>
        </div>
      </div>
      <div className="terminal-body">
        {children}
      </div>
    </div>
  )
}
