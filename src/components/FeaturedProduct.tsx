import type { Product } from '../data/products'
import { ProfileLink } from './ProfileLink'
import { Tag, TagList } from './Tag'

export function FeaturedProduct({ product }: { product: Product }) {
  const { name, owner, description, contribution, technologies, url, image } = product
  const isPortrait = image.height > image.width

  return (
    <article
      className={`grid overflow-hidden rounded-2xl border border-line bg-surface ${isPortrait ? 'md:grid-cols-[18rem_1fr]' : 'lg:grid-cols-[1.2fr_1fr]'}`}
    >
      <img
        {...image}
        loading="lazy"
        className={`w-full object-cover ${isPortrait ? 'h-80 md:h-full' : 'h-full'}`}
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
          <p className="text-sm text-muted">Proprietary product. Image: {owner}</p>
        </div>
      </div>
    </article>
  )
}
