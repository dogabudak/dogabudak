import {DeviceMobileIcon, LocationMarkerIcon, MailIcon} from '@heroicons/react/outline';
import {FC, memo} from 'react';

import {contact, SectionId} from '../../../data/data';
import {ContactType, ContactValue} from '../../../data/dataDef';
import FacebookIcon from '../../Icon/FacebookIcon';
import GithubIcon from '../../Icon/GithubIcon';
import InstagramIcon from '../../Icon/InstagramIcon';
import LinkedInIcon from '../../Icon/LinkedInIcon';
import TwitterIcon from '../../Icon/TwitterIcon';
import Section, {SectionHeading} from '../../Layout/Section';
import ContactForm from './ContactForm';

const ContactValueMap: Record<ContactType, ContactValue> = {
  [ContactType.Email]: {Icon: MailIcon, srLabel: 'Email'},
  [ContactType.Phone]: {Icon: DeviceMobileIcon, srLabel: 'Phone'},
  [ContactType.Location]: {Icon: LocationMarkerIcon, srLabel: 'Location'},
  [ContactType.Github]: {Icon: GithubIcon, srLabel: 'Github'},
  [ContactType.LinkedIn]: {Icon: LinkedInIcon, srLabel: 'LinkedIn'},
  [ContactType.Facebook]: {Icon: FacebookIcon, srLabel: 'Facebook'},
  [ContactType.Twitter]: {Icon: TwitterIcon, srLabel: 'Twitter'},
  [ContactType.Instagram]: {Icon: InstagramIcon, srLabel: 'Instagram'},
};

const Contact: FC = memo(() => {
  const {headerText, description, items} = contact;
  const email = items.find(({type}) => type === ContactType.Email)?.text ?? '';
  return (
    <Section className="overflow-hidden bg-ink-900" sectionId={SectionId.Contact}>
      <div className="pointer-events-none absolute -right-40 top-0 h-[26rem] w-[26rem] rounded-full bg-orange-500/10 blur-[120px]" />
      <SectionHeading eyebrow="04 — Contact" title={headerText} />
      <div className="grid grid-cols-1 gap-8 md:grid-cols-5">
        <div className="reveal flex flex-col gap-y-6 md:col-span-2">
          <p className="text-base leading-relaxed text-slate-300 sm:text-lg">{description}</p>
          <dl className="flex flex-col gap-y-3">
            {items.map(({type, text, href}) => {
              const {Icon, srLabel} = ContactValueMap[type];
              return (
                <div key={srLabel}>
                  <dt className="sr-only">{srLabel}</dt>
                  <dd>
                    <a
                      className="card card-hover group flex items-center gap-x-4 p-3.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
                      href={href}
                      rel="noreferrer"
                      target={href?.startsWith('http') ? '_blank' : undefined}>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400 ring-1 ring-inset ring-orange-400/20">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </span>
                      <span className="flex min-w-0 flex-col">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-slate-500">
                          {srLabel}
                        </span>
                        <span className="truncate text-sm font-medium text-slate-100 transition-colors group-hover:text-orange-300">
                          {text}
                        </span>
                      </span>
                    </a>
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
        <div className="reveal md:col-span-3" style={{transitionDelay: '100ms'}}>
          <div className="card p-6 sm:p-8">
            <ContactForm recipient={email} />
          </div>
        </div>
      </div>
    </Section>
  );
});

Contact.displayName = 'Contact';
export default Contact;
