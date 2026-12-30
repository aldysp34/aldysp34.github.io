import type { Product } from '../data/products'
import { Gallery } from './Gallery'
import { ProfileLink } from './ProfileLink'
import { Tag, TagList } from './Tag'

export function FeaturedProduct({ product }: { product: Product }) {
  const { name, owner, description, contribution, technologies, url, images } = product

  return (
    <article className="grid overflow-hidden rounded-2xl border border-line bg-surface lg:grid-cols-[1.15fr_1fr]">
      <Gallery
        images={images}
        className={images.length > 1 ? 'grid grid-cols-3 gap-px bg-line' : 'grid'}
        imageClassName="h-full w-full object-cover"
      />
      <div className="flex flex-col justify-center p-6 md:p-10">
        <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{name}</h3>
        <p className="mt-4 text-muted">{description}</p>
        <p className="mt-4 mb-6 text-lg">{contribution}</p>
        <TagList label={`Technologies used in ${name}`}>
          {technologies.map((technology) => (
            <Tag key={technology}>{technology}</Tag>
          ))}
        </TagList>
        <div className="mt-7 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
          <ProfileLink label="View product page" hiddenText={`: ${name}`} url={url} />
          <p className="text-sm text-muted">
            Proprietary product. {images.length > 1 ? 'Images' : 'Image'}: {owner}
          </p>
        </div>
      </div>
    </article>
  )
}
