import {FC, memo} from 'react';

import {socialLinks} from '../data/data';

const Socials: FC = memo(() => {
  return (
    <>
      {socialLinks.map(({label, Icon, href}) => (
        <a
          aria-label={label}
          className="rounded-lg p-1 transition duration-300 hover:-translate-y-0.5 hover:text-orange-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
          href={href}
          key={label}
          rel="noreferrer"
          target="_blank">
          <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
        </a>
      ))}
    </>
  );
});

Socials.displayName = 'Socials';
export default Socials;
