import { heroImage } from '../data/products'
import { profile } from '../data/profile'
import { ButtonLink } from './ButtonLink'
import { ProfileLink } from './ProfileLink'

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="bg-[radial-gradient(60rem_34rem_at_85%_10%,rgb(143_166_255/0.13),transparent)]"
    >
      <div className="shell grid gap-12 pt-14 pb-16 md:pt-20 md:pb-24 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-14">
        <div>
          <h1
            id="hero-title"
            className="text-[clamp(2.5rem,7vw,3.75rem)] leading-[1.04] font-semibold tracking-[-0.035em]"
          >
            {profile.headline}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#projects">View Projects</ButtonLink>
            <ButtonLink href="#contact" variant="secondary">
              Contact Me
            </ButtonLink>
          </div>
          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3">
            <ProfileLink label="GitHub" url={profile.github} />
            <ProfileLink label="LinkedIn" url={profile.linkedin} />
          </div>
        </div>

        <figure>
          <img
            {...heroImage}
            fetchPriority="high"
            className="h-auto w-full rounded-2xl border border-line"
          />
          <figcaption className="mt-3 text-sm text-muted">
            Qlola Cash Management, a banking platform I work on. Image: BRI
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
