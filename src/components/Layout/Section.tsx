import classNames from 'classnames';
import {FC, memo, ReactNode} from 'react';

import {SectionId} from '../../data/data';

const Section: FC<{sectionId: SectionId; sectionTitle?: string; noPadding?: boolean; className?: string}> = memo(
  ({children, sectionId, noPadding = false, className}) => {
    return (
      <section
        className={classNames('relative', className, {'px-5 py-20 md:py-28 lg:px-8': !noPadding})}
        id={sectionId}>
        <div className={classNames({'relative mx-auto max-w-screen-lg': !noPadding})}>{children}</div>
      </section>
    );
  },
);

Section.displayName = 'Section';
export default Section;

/**
 * Consistent heading used at the top of each section: a small numbered eyebrow, then the title.
 */
export const SectionHeading: FC<{eyebrow: string; title: ReactNode; className?: string}> = memo(
  ({eyebrow, title, className}) => (
    <div className={classNames('reveal mb-12 flex flex-col gap-y-3 md:mb-16', className)}>
      <span className="flex items-center gap-x-3 text-xs font-semibold uppercase tracking-[0.25em] text-orange-400">
        <span className="bg-accent-gradient h-px w-8" />
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">{title}</h2>
    </div>
  ),
);

SectionHeading.displayName = 'SectionHeading';
