import { useRef, useState, type KeyboardEvent, type MouseEvent } from 'react'
import type { Picture } from '../data/images'

interface GalleryProps {
  images: Picture[]
  /** Styles for the element around the pictures. */
  className: string
  /** Styles for each picture. */
  imageClassName: string
}

const buttonStyle =
  'min-h-11 cursor-pointer rounded-lg border border-line px-4 font-medium transition-colors hover:border-muted hover:bg-line'

/** Pictures that open larger. Without JavaScript, the links open the image file. */
export function Gallery({ images, className, imageClassName }: GalleryProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState<number | null>(null)
  const current = index === null ? null : images[index]

  function open(event: MouseEvent, position: number) {
    // Leave "open in new tab" and similar clicks alone.
    if (event.metaKey || event.ctrlKey || event.shiftKey) return
    event.preventDefault()
    setIndex(position)
    dialog.current?.showModal()
  }

  const move = (step: number) =>
    setIndex((position) => ((position ?? 0) + step + images.length) % images.length)

  function handleKeyDown(event: KeyboardEvent) {
    if (images.length < 2) return
    if (event.key === 'ArrowRight') move(1)
    if (event.key === 'ArrowLeft') move(-1)
  }

  return (
    <>
      <div className={className}>
        {images.map((image, position) => (
          <a
            key={image.src}
            href={image.src}
            onClick={(event) => open(event, position)}
            className="block cursor-zoom-in overflow-hidden"
          >
            <img
              src={image.src}
              width={image.width}
              height={image.height}
              alt={`${image.alt} (enlarge)`}
              loading="lazy"
              className={`transition-transform duration-300 hover:scale-[1.03] ${imageClassName}`}
            />
          </a>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-label="Enlarged image"
        onClose={() => setIndex(null)}
        onKeyDown={handleKeyDown}
        onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
        className="m-auto max-w-[95vw] rounded-2xl border border-line bg-surface p-4 text-ink backdrop:bg-black/80"
      >
        {current && (
          <figure>
            <img
              src={current.src}
              width={current.width}
              height={current.height}
              alt={current.alt}
              className="mx-auto h-auto max-h-[76vh] w-auto max-w-full rounded-lg"
            />
            <figcaption className="mt-3 text-center text-sm text-muted">{current.alt}</figcaption>
          </figure>
        )}
        <div className="mt-4 flex justify-center gap-2">
          {images.length > 1 && (
            <>
              <button type="button" onClick={() => move(-1)} className={buttonStyle}>
                Previous
              </button>
              <button type="button" onClick={() => move(1)} className={buttonStyle}>
                Next
              </button>
            </>
          )}
          <button type="button" onClick={() => dialog.current?.close()} className={buttonStyle}>
            Close
          </button>
        </div>
      </dialog>
    </>
  )
}
