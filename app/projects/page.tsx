import Link from '@/components/Link'
import ProjectArtwork from '@/components/ProjectArtwork'
import { commercialWork, work } from '@/data/portfolio'
import { genPageMetadata } from 'app/seo'
export const metadata = genPageMetadata({
  title: 'Selected software engineering projects',
  description:
    'Commercial engineering case studies across contact centres, formulation software, healthcare, automotive and finance, plus independent projects.',
})
export default function Projects() {
  return (
    <div className="folio-section projects-page">
      <span className="eyebrow">IDEAS INTO EXPERIENCES</span>
      <h1>
        Selected <em>work.</em>
      </h1>
      <p className="page-intro">
        Commercial systems I helped deliver, followed by independent projects and other engineering
        work.
      </p>
      <section aria-labelledby="commercial-work" className="mb-12">
        <h2 id="commercial-work" className="mb-5 text-2xl font-semibold">
          Commercial projects
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {commercialWork.map((project) => (
            <article
              className="border-current/20 scroll-mt-24 rounded-2xl border p-5 sm:p-6"
              id={project.id}
              key={project.id}
            >
              <span className="eyebrow">{project.category}</span>
              <h3 className="mb-3 mt-2 text-xl font-semibold">{project.name}</h3>
              <p>{project.summary}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                {project.contributions.map((contribution) => (
                  <li key={contribution}>{contribution}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <h2 className="mb-5 text-2xl font-semibold">Independent projects and other work</h2>
      {work.map((p) => (
        <article className="project-detail" id={p.id} key={p.id}>
          <ProjectArtwork kind={p.kind} />
          <div>
            <span className="eyebrow">{p.category}</span>
            <h3 className="text-2xl font-semibold">{p.name}</h3>
            <p>{p.detail}</p>
            {p.href && (
              <Link className="underlined-link" href={p.href}>
                {p.action} ↗
              </Link>
            )}
          </div>
        </article>
      ))}
    </div>
  )
}
