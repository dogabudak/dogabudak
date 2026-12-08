import {Dialog, Transition} from '@headlessui/react';
import {MenuAlt3Icon, XIcon} from '@heroicons/react/outline';
import classNames from 'classnames';
import Link from 'next/link';
import {FC, Fragment, memo, useCallback, useEffect, useMemo, useState} from 'react';

import {SectionId} from '../../data/data';
import {useNavObserver} from '../../hooks/useNavObserver';

export const headerID = 'headerNav';

const Header: FC = memo(() => {
  const [currentSection, setCurrentSection] = useState<SectionId | null>(null);
  const navSections = useMemo(() => [SectionId.About, SectionId.Resume, SectionId.Projects, SectionId.Contact], []);

  const intersectionHandler = useCallback((section: SectionId | null) => {
    section && setCurrentSection(section);
  }, []);

  useNavObserver(navSections.map(section => `#${section}`).join(','), intersectionHandler);

  return (
    <>
      <MobileNav currentSection={currentSection} navSections={navSections} />
      <DesktopNav currentSection={currentSection} navSections={navSections} />
    </>
  );
});

const useScrolled = (offset = 24) => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, [offset]);
  return scrolled;
};

const Logo: FC = memo(() => (
  <Link href={`/#${SectionId.Hero}`} passHref>
    <a className="group flex items-center gap-x-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400">
      <span className="bg-accent-gradient flex h-8 w-8 items-center justify-center rounded-lg font-display text-sm font-bold text-white shadow-md shadow-orange-500/30">
        DB
      </span>
      <span className="font-display text-sm font-semibold tracking-tight text-white">Doğa Budak</span>
    </a>
  </Link>
));
Logo.displayName = 'Logo';

const DesktopNav: FC<{navSections: SectionId[]; currentSection: SectionId | null}> = memo(
  ({navSections, currentSection}) => {
    const scrolled = useScrolled();
    const baseClass =
      'rounded-full px-4 py-1.5 text-sm font-medium capitalize transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400';
    const activeClass = classNames(baseClass, 'bg-white/10 text-white');
    const inactiveClass = classNames(baseClass, 'text-slate-400 hover:text-white');
    return (
      <header
        className={classNames(
          'fixed inset-x-0 top-0 z-50 hidden border-b transition-all duration-300 sm:block',
          scrolled ? 'border-white/[0.06] bg-ink-950/70 py-3 backdrop-blur-xl' : 'border-transparent py-5',
        )}
        id={headerID}>
        <div className="mx-auto flex max-w-screen-lg items-center justify-between px-5 lg:px-8">
          <Logo />
          <nav className="flex items-center gap-x-1 rounded-full border border-white/10 bg-white/[0.03] p-1 backdrop-blur">
            {navSections.map(section => (
              <NavItem
                activeClass={activeClass}
                current={section === currentSection}
                inactiveClass={inactiveClass}
                key={section}
                section={section}
              />
            ))}
          </nav>
        </div>
      </header>
    );
  },
);

const MobileNav: FC<{navSections: SectionId[]; currentSection: SectionId | null}> = memo(
  ({navSections, currentSection}) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);

    const toggleOpen = useCallback(() => {
      setIsOpen(!isOpen);
    }, [isOpen]);

    const baseClass =
      'rounded-xl px-4 py-3 text-base font-medium capitalize transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400';
    const activeClass = classNames(baseClass, 'bg-white/10 text-white');
    const inactiveClass = classNames(baseClass, 'text-slate-300 hover:bg-white/5');
    return (
      <>
        <button
          aria-label="Menu Button"
          className="fixed right-4 top-4 z-40 rounded-xl border border-white/10 bg-ink-950/70 p-2.5 text-white backdrop-blur-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 sm:hidden"
          onClick={toggleOpen}>
          <MenuAlt3Icon className="h-6 w-6" />
          <span className="sr-only">Open sidebar</span>
        </button>
        <Transition.Root as={Fragment} show={isOpen}>
          <Dialog as="div" className="fixed inset-0 z-40 flex justify-end sm:hidden" onClose={toggleOpen}>
            <Transition.Child
              as={Fragment}
              enter="transition-opacity ease-linear duration-300"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="transition-opacity ease-linear duration-300"
              leaveFrom="opacity-100"
              leaveTo="opacity-0">
              <Dialog.Overlay className="fixed inset-0 bg-ink-950/70 backdrop-blur-sm" />
            </Transition.Child>
            <Transition.Child
              as={Fragment}
              enter="transition ease-out duration-300 transform"
              enterFrom="translate-x-full"
              enterTo="translate-x-0"
              leave="transition ease-in duration-200 transform"
              leaveFrom="translate-x-0"
              leaveTo="translate-x-full">
              <div className="relative flex w-4/5 max-w-xs flex-col gap-y-8 border-l border-white/10 bg-ink-900 p-5">
                <div className="flex items-center justify-between">
                  <Logo />
                  <button
                    aria-label="Close menu"
                    className="rounded-lg p-2 text-slate-300 hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
                    onClick={toggleOpen}>
                    <XIcon className="h-6 w-6" />
                  </button>
                </div>
                <nav className="flex flex-col gap-y-1">
                  {navSections.map(section => (
                    <NavItem
                      activeClass={activeClass}
                      current={section === currentSection}
                      inactiveClass={inactiveClass}
                      key={section}
                      onClick={toggleOpen}
                      section={section}
                    />
                  ))}
                </nav>
              </div>
            </Transition.Child>
          </Dialog>
        </Transition.Root>
      </>
    );
  },
);

const NavItem: FC<{
  section: string;
  current: boolean;
  activeClass: string;
  inactiveClass: string;
  onClick?: () => void;
}> = memo(({section, current, inactiveClass, activeClass, onClick}) => {
  return (
    <Link href={`/#${section}`} passHref>
      <a
        aria-current={current ? 'location' : undefined}
        className={classNames(current ? activeClass : inactiveClass)}
        key={section}
        onClick={onClick}>
        {section}
      </a>
    </Link>
  );
});

Header.displayName = 'Header';
export default Header;
