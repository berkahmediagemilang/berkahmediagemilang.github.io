import type { ComponentProps } from 'react'
import type { Feature, SocialLink as ISocialLink } from '@rspress/core'
import '@rspress/core/dist/theme/components/SocialLinks/index.css'
import { useFrontmatter, useLang, useSite, socialLinks as socialLinkIcons } from '@rspress/core/runtime'
import {
  HomeLayout as BasicHomeLayout,
  Layout as BasicLayout,
  Link,
} from '@rspress/core/theme-original'

/**
 * BMG docs keep Rspress's stock navigation and routing. This override gives
 * the home page a BMG identity: a cream/navy/red masthead, a numbered index,
 * the stack spec sheet with a BMG stamp, and an event-numbers band drawn from
 * the service and event catalogues. The shape differs deliberately from the
 * other Rspress site it was inspired by; all copy comes from front matter.
 */

type HeroCopy = {
  name?: string
  text?: string
  tagline?: string
  eyebrow?: string
  actions?: { text: string; link: string }[]
}

type IndexCopy = {
  eyebrow?: string
  title?: string
}

type Specs = {
  eyebrow?: string
  title?: string
  note?: string
  groups?: { label: string; items: { term: string; value: string; url?: string }[] }[]
  action?: { text: string; link: string }
}

type Highlights = {
  eyebrow?: string
  title?: string
  note?: string
  items?: { value: string; label: string; detail: string; link: string }[]
}

export function HomeHero() {
  const { frontmatter } = useFrontmatter()
  const hero = (frontmatter?.hero ?? {}) as HeroCopy
  const [primary, secondary] = hero.actions ?? []

  return (
    <section className="docs-hero">
      <div className="docs-hero__inner">
        <div className="docs-hero__meta">
          <span className="docs-hero__mark" aria-hidden="true" />
          <span className="docs-hero__rule" aria-hidden="true" />
          <span>{hero.eyebrow ?? 'BMG Docs'}</span>
        </div>
        <h1 className="docs-hero__title">{hero.name}</h1>
        <p className="docs-hero__lead">{hero.text}</p>
        <p className="docs-hero__tagline">{hero.tagline}</p>
        <div className="docs-hero__actions">
          {primary ? (
            <Link href={primary.link} className="docs-hero__cta">
              {primary.text}
            </Link>
          ) : null}
          {secondary ? (
            <Link href={secondary.link} className="docs-hero__link">
              {secondary.text}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  )
}

export function HomeFeature({ features: featuresProp }: { features?: Feature[] }) {
  const { frontmatter } = useFrontmatter()
  const features = featuresProp ?? (frontmatter?.features as Feature[] | undefined) ?? []
  const index = (frontmatter?.index ?? {}) as IndexCopy

  return (
    <section className="docs-index">
      <div className="docs-index__head">
        <span className="docs-index__eyebrow">{index.eyebrow ?? 'Contents'}</span>
        <h2 className="docs-index__title">{index.title ?? 'Pick a section.'}</h2>
      </div>
      <ol className="docs-index__list">
        {features.map((feature, position) => (
          <li className="docs-index__row" key={feature.title}>
            <Link href={feature.link ?? '/'} className="docs-index__link">
              <span className="docs-index__num" aria-hidden="true">
                {String(position + 1).padStart(2, '0')}
              </span>
              <span className="docs-index__name">{feature.title}</span>
              <span className="docs-index__detail">{feature.details}</span>
              <span className="docs-index__arrow" aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  )
}

function HomeStack() {
  const { frontmatter } = useFrontmatter()
  const lang = useLang()
  const specs = (frontmatter?.specs ?? {}) as Specs
  const groups = specs.groups ?? []

  return (
    <section className="docs-stack">
      <div className="docs-stack__head">
        <span className="docs-stack__stamp" aria-hidden="true">BMG</span>
        <span className="docs-stack__eyebrow">{specs.eyebrow}</span>
        <h2 className="docs-stack__title">{specs.title}</h2>
        <p className="docs-stack__note">{specs.note}</p>
      </div>
      <div className="docs-stack__grid">
        {groups.map(group => (
          <section className="docs-stack__group" key={group.label}>
            <h3 className="docs-stack__label">{group.label}</h3>
            <dl className="docs-stack__list">
              {group.items.map(item => (
                <div className="docs-stack__row" key={item.term}>
                  <dt className="docs-stack__term">{item.term}</dt>
                  <dd className="docs-stack__value">
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="docs-stack__source"
                        aria-label={`${item.value} (${lang === 'en' ? 'opens in a new tab' : 'terbuka di tab baru'})`}
                      >
                        {item.value}
                        <span className="docs-stack__external" aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
      {specs.action ? (
        <div className="docs-stack__foot">
          <Link href={specs.action.link} className="docs-stack__link">
            {specs.action.text}
          </Link>
        </div>
      ) : null}
    </section>
  )
}

/** BMG-only band: verifiable figures from the service and event catalogues. */
function HomeHighlights() {
  const { frontmatter } = useFrontmatter()
  const highlights = (frontmatter?.highlights ?? {}) as Highlights
  const items = highlights.items ?? []
  if (!items.length) return null

  return (
    <section className="docs-highlights">
      <div className="docs-highlights__inner">
        <div className="docs-highlights__head">
          <span className="docs-highlights__eyebrow">{highlights.eyebrow}</span>
          <h2 className="docs-highlights__title">{highlights.title}</h2>
          <p className="docs-highlights__note">{highlights.note}</p>
        </div>
        <ol className="docs-highlights__grid">
          {items.map(item => (
            <li className="docs-highlights__item" key={item.label}>
              <Link href={item.link} className="docs-highlights__link">
                <span className="docs-highlights__value">{item.value}</span>
                <span className="docs-highlights__label">{item.label}</span>
                <span className="docs-highlights__detail">{item.detail}</span>
                <span className="docs-highlights__arrow" aria-hidden="true">↗</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Layout(props: ComponentProps<typeof BasicLayout>) {
  const { site } = useSite()
  const lang = useLang()
  const home = lang === 'en' ? '/en/' : '/'

  return (
    <BasicLayout
      {...props}
      afterNavTitle={
        <Link href={home} className="docs-nav-title">
          {site.title}
        </Link>
      }
    />
  )
}

export function HomeLayout(props: ComponentProps<typeof BasicHomeLayout>) {
  return <BasicHomeLayout {...props} afterFeatures={<><HomeStack /><HomeHighlights /></>} />
}

export function SocialLinks({ socialLinks: linksProp }: { socialLinks?: ISocialLink[] }) {
  const { site } = useSite()
  const lang = useLang()
  const links = site.themeConfig.socialLinks || linksProp || []

  return (
    <div className="rp-social-links">
      {links.map(link => {
        const { icon, content } = link
        const html = typeof icon === 'string' ? socialLinkIcons[icon] : icon?.svg
        const label = typeof icon === 'string' ? icon : 'Social link'
        return (
          <a
            key={content}
            href={content}
            target="_blank"
            rel="noopener noreferrer"
            className="rp-social-links__item"
            aria-label={`${label} (${lang === 'en' ? 'opens in a new tab' : 'terbuka di tab baru'})`}
          >
            <div className="rp-social-links__icon" dangerouslySetInnerHTML={{ __html: html ?? '' }} />
          </a>
        )
      })}
    </div>
  )
}

// oxlint-disable-next-line react/only-export-components -- Rspress requires this star re-export for ESM overrides.
export * from '@rspress/core/theme-original'
