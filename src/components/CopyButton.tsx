import { useState } from 'react'

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [message, setMessage] = useState(label)

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setMessage('Copied')
    } catch {
      setMessage('Couldn’t copy')
    }
    setTimeout(() => setMessage(label), 2000)
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="js-only min-h-11 cursor-pointer rounded-lg border border-line px-5 font-medium transition-colors hover:border-muted hover:bg-surface"
    >
      <span aria-live="polite">{message}</span>
    </button>
  )
}
