import Image from 'next/image'
import Link from '@/components/Link'
import { commercialWork } from '@/data/portfolio'

const visuals: Record<string, { mark: string; icon: string; logo?: string; logoWidth?: number }> = {
  'akixi-cx-suite': {
    mark: 'AX',
    logo: '/static/images/portfolio/akixi.svg',
    icon: 'M3 4v16h18 M7 15l4-5 4 3 5-7',
  },
  'cpl-genesis': {
    mark: 'QX',
    logo: '/static/images/portfolio/quinnox.svg',
    logoWidth: 74,
    icon: 'M9 3h6 M10 3v7l-5 8a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-8V3 M8 15h8',
  },
  'caci-care': {
    mark: 'CACI',
    logo: '/static/images/portfolio/caci.svg',
    icon: 'M12 21 4 13a5 5 0 0 1 8-6 5 5 0 0 1 8 6z M8 12h8 M12 8v8',
  },
  bmw: {
    mark: 'BMW',
    logo: '/static/images/portfolio/bmw.svg',
    icon: 'M4 16v3m16-3v3M3 12l3-6h12l3 6v5H3z M3 12h18 M6 15h2 M16 15h2',
  },
  'quinnox-calypso': {
    mark: 'QX',
    logo: '/static/images/portfolio/quinnox.svg',
    logoWidth: 74,
    icon: 'M4 7h15l-4-4m4 4-4 4 M20 17H5l4-4m-4 4 4 4',
  },
  'phenom-careers': {
    mark: 'PH',
    logo: '/static/images/portfolio/phenom.svg',
    icon: 'M3 7h18v13H3z M8 7V4h8v3 M3 12h18 M10 12v2h4v-2',
  },
}

export default function CommercialWorkGrid() {
  return (
    <section aria-labelledby="commercial-work-heading" className="mb-10">
      <h3 id="commercial-work-heading" className="mb-4 text-xl font-semibold">
        Commercial projects
      </h3>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {commercialWork.map((project) => {
          const visual = visuals[project.id]
          return (
            <li key={project.id}>
              <Link
                href={`/projects#${project.id}`}
                className="group flex h-full flex-col rounded-2xl border border-neutral-300 p-5 transition-colors hover:border-neutral-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 dark:border-neutral-700 dark:hover:border-neutral-400"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span
                    aria-hidden="true"
                    className="flex h-12 min-w-12 items-center justify-center rounded-xl bg-neutral-100 px-2 text-xs font-bold tracking-wide text-neutral-900"
                  >
                    {visual?.logo ? (
                      <Image
                        src={visual.logo}
                        alt=""
                        width={visual.logoWidth ?? 32}
                        height={32}
                        className="max-h-8 object-contain"
                        unoptimized
                      />
                    ) : (
                      (visual?.mark ?? project.name.slice(0, 2).toUpperCase())
                    )}
                  </span>
                  {visual && (
                    <svg
                      aria-hidden="true"
                      className="h-6 w-6 text-neutral-600 dark:text-neutral-300"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d={visual.icon} />
                    </svg>
                  )}
                </div>
                <span className="eyebrow">{project.category}</span>
                <h4 className="mb-2 mt-1 text-lg font-semibold">{project.name}</h4>
                <p className="mb-4 text-sm leading-relaxed">{project.summary}</p>
                <span
                  aria-hidden="true"
                  className="mt-auto text-sm font-semibold group-hover:underline"
                >
                  View project ↗
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
