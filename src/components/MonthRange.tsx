/** "July 2024" becomes "2024-07"; anything else, such as "Present", has no date. */
function toIsoMonth(text: string) {
  const time = Date.parse(`1 ${text} UTC`)
  return Number.isNaN(time) ? undefined : new Date(time).toISOString().slice(0, 7)
}

function Month({ text }: { text: string }) {
  const isoMonth = toIsoMonth(text)
  return isoMonth ? <time dateTime={isoMonth}>{text}</time> : text
}

export function MonthRange({ start, end }: { start: string; end: string }) {
  return (
    <>
      <Month text={start} /> – <Month text={end} />
    </>
  )
}
