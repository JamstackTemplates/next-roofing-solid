import type { Metadata } from 'next';
import { business } from '../../content/business';
import { projects, projectsAreExamples } from '../../content/projects';
import { services } from '../../content/services';
import { GoogleMap } from '../../components/google-map';
import { HoursTable } from '../../components/hours-table';
import { PageHead } from '../../components/page-head';
import { ProjectLedger } from '../../components/project-ledger';
import { SiteLink } from '../../components/site-link';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Projects',
  description: projectsAreExamples
    ? 'Example roofing job sheets for pitched and flat roofs.'
    : 'Completed roofing projects for residential and commercial properties.',
  alternates: { canonical: absoluteUrl('/projects/') },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHead
        eyebrow={projectsAreExamples ? 'Project examples' : 'Completed roofs archive'}
        specLabel={`${projects.length} ${projectsAreExamples ? 'EXAMPLE JOBS' : 'DOCUMENTED BUILDS'}`}
        title={projectsAreExamples ? 'Example roofing job sheets.' : 'Field job sheets from completed roofs.'}
      >
        <p>
          {projectsAreExamples
            ? 'These examples show roof pitch, area, the issue addressed and the work involved.'
            : 'Our job sheets record roof pitch, area, the issue addressed and the work completed.'}
        </p>
      </PageHead>

      <section className="wrap py-12">
        <ProjectLedger items={projects} services={services} />
      </section>

      <section className="border-t border-line-strong bg-bg-band py-16">
        <div className={`wrap grid gap-10 ${business.address ? 'lg:grid-cols-12' : ''}`}>
          <div className={business.address ? 'lg:col-span-5' : 'max-w-2xl'}>
            <h2 className="text-3xl font-extrabold">
              {business.serviceArea ? `Serving ${business.serviceArea}` : 'Request an inspection in your area'}
            </h2>
            {business.serviceLocations.length > 0 && <ul className="mt-5 flex flex-wrap gap-2" aria-label="Towns we serve">
              {business.serviceLocations.map(area => <li key={area} className="spec-tag">{area}</li>)}
            </ul>}
            {business.hours.length > 0 && <div className="mt-6">
              <HoursTable hours={business.hours} heading={business.address ? undefined : "Office hours"} />
            </div>}
            <div className="mt-6">
              <SiteLink href="/contact/" className="button">Request a roof inspection</SiteLink>
            </div>
          </div>

          {business.address && <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-ui border border-line-strong bg-surface">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3 font-mono text-xs">
                <span className="font-bold text-ink">YARD LOCATION</span>
                <address className="not-italic text-muted">{business.formattedAddress}</address>
              </div>
              <GoogleMap
                address={business.mapAddress}
                title={`${business.name} yard and showroom at ${business.formattedAddress}`}
              />
            </div>
          </div>}
        </div>
      </section>
    </>
  );
}
