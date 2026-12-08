import Image from 'next/image';
import {FC, memo} from 'react';

import {aboutData, SectionId} from '../../data/data';
import Section, {SectionHeading} from '../Layout/Section';

const About: FC = memo(() => {
  const {profileImageSrc, description, aboutItems} = aboutData;
  return (
    <Section className="bg-ink-950" sectionId={SectionId.About}>
      <SectionHeading eyebrow="01 — About" title="A little about me" />
      <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-5">
        {!!profileImageSrc && (
          <div className="reveal mx-auto w-full max-w-xs md:col-span-2 md:max-w-none">
            <div className="relative">
              <div className="bg-accent-gradient absolute -inset-3 rounded-[2rem] opacity-30 blur-2xl" />
              <div className="bg-accent-gradient relative rounded-[1.75rem] p-[2px]">
                <div className="relative aspect-square overflow-hidden rounded-[1.65rem] bg-ink-900">
                  <Image
                    alt="Portrait of Doğa Budak"
                    layout="fill"
                    objectFit="cover"
                    objectPosition="55% 30%"
                    placeholder="blur"
                    src={profileImageSrc}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
        <div className="flex flex-col gap-y-8 md:col-span-3">
          <div className="reveal">{description}</div>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {aboutItems.map(({label, text, Icon}, idx) => (
              <li className="reveal sm:last:odd:col-span-2" key={idx} style={{transitionDelay: `${idx * 60}ms`}}>
                <div className="card card-hover flex h-full items-center gap-x-4 p-4">
                  {Icon && (
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400 ring-1 ring-inset ring-orange-400/20">
                      <Icon className="h-5 w-5" />
                    </span>
                  )}
                  <div className="flex min-w-0 flex-col">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-slate-500">
                      {label}
                    </span>
                    <span className="text-sm font-medium text-slate-100">{text}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
});

About.displayName = 'About';
export default About;
