import { ArrowUpRight } from 'lucide-react'
import { useEffect } from 'react'
import { Link } from 'react-router'
import { PRESENTATIONS, PresentationThumbnail } from '@/entities/exposicion'
import { EditorialComposer } from '@/features/editorial-composer'
import { BRAND, ROUTES } from '@/shared/config'
import { StudioShell } from '@/widgets/studio-shell'

export function HomePage() {
  useEffect(() => {
    document.title = `${BRAND.name} · Estudio editorial`
  }, [])

  return (
    <StudioShell>
      <div className="space-y-10">
        <EditorialComposer />

        <section aria-labelledby="recent-presentations-heading">
          <div className="mb-5 flex items-baseline justify-between border-b border-outline pb-3">
            <h2
              id="recent-presentations-heading"
              className="studio-heading text-lg font-semibold tracking-[-0.02em] text-paper"
            >
              Presentaciones recientes
            </h2>
            <Link
              to={ROUTES.PRESENTATIONS}
              className="inline-flex items-center gap-1 text-xs font-medium text-stone transition-colors hover:text-lime"
            >
              <span>Ver biblioteca</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PRESENTATIONS.map((project) => (
              <PresentationThumbnail key={project.id} project={project} />
            ))}
          </div>
        </section>
      </div>
    </StudioShell>
  )
}
