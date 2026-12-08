import {ExternalLinkIcon} from '@heroicons/react/outline';
import classNames from 'classnames';
import {FC, memo} from 'react';

import {projects, SectionId} from '../../data/data';
import {Project, ProjectStatus} from '../../data/dataDef';
import Section, {SectionHeading} from '../Layout/Section';

const groups: {status: ProjectStatus; title: string; subtitle: string}[] = [
  {status: 'building', title: 'Building now', subtitle: 'Games, apps and tools I am actively working on.'},
  {status: 'finished', title: 'Shipped', subtitle: 'Finished open-source libraries and websites.'},
];

const Projects: FC = memo(() => {
  return (
    <Section className="bg-ink-950" sectionId={SectionId.Projects}>
      <SectionHeading eyebrow="03 — Projects" title="Things I've built" />
      <div className="flex flex-col gap-y-16">
        {groups.map(({status, title, subtitle}) => {
          const items = projects.filter(project => project.status === status);
          return (
            <div className="flex flex-col gap-y-6" key={status}>
              <div className="reveal flex flex-col gap-y-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="flex items-center gap-x-3 font-display text-xl font-semibold text-white">
                  {title}
                  <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-xs font-medium tabular-nums text-slate-400 ring-1 ring-inset ring-white/10">
                    {items.length}
                  </span>
                </h3>
                <p className="text-sm text-slate-500">{subtitle}</p>
              </div>
              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((project, index) => (
                  <li
                    className={classNames('reveal', {'sm:col-span-2': project.featured})}
                    key={project.name}
                    style={{transitionDelay: `${(index % 3) * 70}ms`}}>
                    <ProjectCard project={project} />
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
});

Projects.displayName = 'Projects';
export default Projects;

const StatusBadge: FC<{status: ProjectStatus}> = memo(({status}) =>
  status === 'finished' ? (
    <span className="inline-flex items-center gap-x-1.5 rounded-full bg-emerald-400/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300 ring-1 ring-inset ring-emerald-400/20">
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
      Finished
    </span>
  ) : (
    <span className="inline-flex items-center gap-x-1.5 rounded-full bg-orange-400/10 px-2.5 py-1 text-[11px] font-semibold text-orange-300 ring-1 ring-inset ring-orange-400/20">
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-orange-400" />
      </span>
      In progress
    </span>
  ),
);
StatusBadge.displayName = 'StatusBadge';

const ProjectCard: FC<{project: Project}> = memo(({project}) => {
  const {name, description, kind, href, status, featured} = project;
  const isExternal = !!href;

  const body = (
    <>
      <div className="bg-accent-gradient absolute inset-x-0 top-0 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      {featured && (
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-orange-500/10 blur-3xl" />
      )}
      <div className="flex items-center justify-between gap-x-3">
        <StatusBadge status={status} />
        {isExternal ? (
          <ExternalLinkIcon className="h-5 w-5 text-slate-600 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange-400" />
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-y-2">
        <h4
          className={classNames(
            'break-words font-display font-semibold leading-snug text-white',
            featured ? 'text-xl sm:text-2xl' : 'text-lg',
          )}>
          {name}
        </h4>
        {description && (
          <p className={classNames('leading-relaxed text-slate-400', featured ? 'text-[15px] sm:max-w-md' : 'text-sm')}>
            {description}
          </p>
        )}
      </div>
      {kind && <span className="text-xs font-medium uppercase tracking-[0.15em] text-slate-500">{kind}</span>}
    </>
  );

  const className = 'card card-hover group relative flex h-full flex-col gap-y-4 overflow-hidden p-5 sm:p-6';

  return isExternal ? (
    <a
      className={classNames(className, 'focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400')}
      href={href}
      rel="noreferrer"
      target="_blank">
      {body}
    </a>
  ) : (
    <div className={className}>{body}</div>
  );
});
ProjectCard.displayName = 'ProjectCard';
