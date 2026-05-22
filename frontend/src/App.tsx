import { useEffect, useState } from 'react'

export default function App() {
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/hello')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((data: { message: string }) => setMessage(data.message))
      .catch((err: Error) => setError(err.message))
  }, [])

  return (
    <div style={{ fontFamily: 'sans-serif', padding: '2rem' }}>
      <h1>my-test-claude-project</h1>
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {message && <p>{message}</p>}
      {!message && !error && <p>Loading…</p>}
    </div>
  )
}
