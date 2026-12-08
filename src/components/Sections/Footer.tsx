import {ArrowUpIcon} from '@heroicons/react/outline';
import {FC, memo} from 'react';

import {SectionId} from '../../data/data';
import Socials from '../Socials';

const Footer: FC = memo(() => (
  <footer className="border-t border-white/[0.06] bg-ink-950 px-5 py-10 lg:px-8">
    <div className="mx-auto flex max-w-screen-lg flex-col items-center justify-between gap-6 sm:flex-row">
      <span className="text-sm text-slate-500">
        © {new Date().getFullYear()} <span className="text-slate-300">Doğa Budak</span> · Munich
      </span>
      <div className="flex items-center gap-x-4 text-slate-500">
        <Socials />
      </div>
      <a
        className="group inline-flex items-center gap-x-2 text-sm text-slate-400 transition-colors hover:text-white focus:outline-none focus-visible:text-white"
        href={`/#${SectionId.Hero}`}>
        Back to top
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 transition group-hover:-translate-y-0.5 group-hover:border-orange-400/40">
          <ArrowUpIcon className="h-4 w-4" />
        </span>
      </a>
    </div>
  </footer>
));

Footer.displayName = 'Footer';
export default Footer;
