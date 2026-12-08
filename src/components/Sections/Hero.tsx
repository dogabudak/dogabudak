import {ChevronDownIcon} from '@heroicons/react/outline';
import classNames from 'classnames';
import Image from 'next/image';
import {FC, memo} from 'react';

import {heroData, SectionId} from '../../data/data';
import Section from '../Layout/Section';
import Socials from '../Socials';

const Hero: FC = memo(() => {
  const {imageSrc, name, eyebrow, description, actions} = heroData;

  return (
    <Section noPadding sectionId={SectionId.Hero}>
      <div className="relative flex min-h-screen w-full items-center overflow-hidden">
        {/* Background: starfield, darkened and faded into the page colour */}
        <Image
          alt=""
          aria-hidden
          className="absolute z-0 opacity-90"
          layout="fill"
          objectFit="cover"
          placeholder="blur"
          priority
          src={imageSrc}
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-ink-950/30 via-ink-950/50 to-ink-950" />
        <div className="pointer-events-none absolute -left-40 top-1/4 z-0 h-[28rem] w-[28rem] animate-glow rounded-full bg-orange-500/20 blur-[120px]" />
        <div className="pointer-events-none absolute -right-32 bottom-10 z-0 h-[24rem] w-[24rem] animate-glow rounded-full bg-indigo-500/20 blur-[120px] [animation-delay:3s]" />

        <div className="relative z-10 mx-auto w-full max-w-screen-lg px-5 pb-24 pt-32 lg:px-8">
          <div className="flex max-w-3xl flex-col gap-y-7">
            <span className="inline-flex w-max items-center gap-x-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200 backdrop-blur sm:text-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-400" />
              </span>
              {eyebrow}
            </span>

            <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Hi, I&apos;m <span className="text-gradient">{name}</span>.
            </h1>

            <div className="flex flex-col gap-y-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {description}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              {actions.map(({href, text, primary, Icon}) => (
                <a
                  className={classNames(
                    'group inline-flex items-center gap-x-2 rounded-full px-6 py-3 text-sm font-semibold transition duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950 sm:text-base',
                    primary
                      ? 'bg-accent-gradient text-white shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:brightness-110'
                      : 'border-white/15 border bg-white/5 text-white backdrop-blur hover:border-white/30 hover:bg-white/10',
                  )}
                  href={href}
                  key={text}>
                  {text}
                  {Icon && <Icon className="h-5 w-5 transition-transform group-hover:translate-y-0.5" />}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-x-5 pt-2 text-slate-400">
              <span className="hidden text-xs font-medium uppercase tracking-[0.2em] text-slate-500 sm:inline">
                Find me on
              </span>
              <span className="bg-white/15 hidden h-px w-8 sm:inline" />
              <div className="flex items-center gap-x-4">
                <Socials />
              </div>
            </div>
          </div>
        </div>

        <a
          aria-label="Scroll to About"
          className="absolute inset-x-0 bottom-8 z-10 mx-auto flex w-max flex-col items-center gap-y-2 text-xs uppercase tracking-[0.25em] text-slate-400 transition-colors hover:text-white focus:outline-none focus-visible:text-white"
          href={`/#${SectionId.About}`}>
          Scroll
          <ChevronDownIcon className="h-5 w-5 animate-float" />
        </a>
      </div>
    </Section>
  );
});

Hero.displayName = 'Hero';
export default Hero;
