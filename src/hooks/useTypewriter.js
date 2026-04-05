import { useState, useEffect, useCallback } from 'react'

export function useTypewriter(lines, { typeSpeed = 40, lineDelay = 150, startDelay = 600 } = {}) {
  const [displayed, setDisplayed] = useState([])
  const [lineIdx, setLineIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [done, setDone] = useState(false)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setStarted(true), startDelay)
    return () => clearTimeout(t)
  }, [startDelay])

  useEffect(() => {
    if (!started || done) return

    if (lineIdx >= lines.length) {
      setDone(true)
      return
    }

    const line = lines[lineIdx]

    if (line.instant) {
      setDisplayed(prev => {
        const next = [...prev]
        next[lineIdx] = { ...line }
        return next
      })
      const t = setTimeout(() => {
        setLineIdx(i => i + 1)
        setCharIdx(0)
      }, lineDelay)
      return () => clearTimeout(t)
    }

    if (charIdx <= line.text.length) {
      const t = setTimeout(() => {
        setDisplayed(prev => {
          const next = [...prev]
          next[lineIdx] = { ...line, text: line.text.slice(0, charIdx) }
          return next
        })
        setCharIdx(c => c + 1)
      }, typeSpeed)
      return () => clearTimeout(t)
    } else {
      const t = setTimeout(() => {
        setLineIdx(i => i + 1)
        setCharIdx(0)
      }, lineDelay)
      return () => clearTimeout(t)
    }
  }, [started, lineIdx, charIdx, lines, typeSpeed, lineDelay, done])

  return { displayed, done, currentLine: lineIdx }
}
