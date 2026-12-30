interface ProfileLinkProps {
  label: string
  /** Empty until it is filled in; a reminder is shown instead of a dead link. */
  url: string
  /** Visible text, when it should differ from the label. */
  text?: string
  /** Extra words for screen readers, when the visible text isn't enough. */
  hiddenText?: string
}

export function ProfileLink({ label, url, text = label, hiddenText }: ProfileLinkProps) {
  if (!url) {
    return (
      <span className="border-b border-dashed border-muted pb-0.5 text-muted">
        {label} not added yet
      </span>
    )
  }

  const isEmail = url.startsWith('mailto:')

  return (
    <a
      href={url}
      {...(!isEmail && { target: '_blank', rel: 'noopener noreferrer' })}
      className="border-b border-muted pb-0.5 break-words transition-colors hover:border-accent hover:text-accent"
    >
      {text}
      {hiddenText && <span className="sr-only"> {hiddenText}</span>}
      {!isEmail && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  )
}
