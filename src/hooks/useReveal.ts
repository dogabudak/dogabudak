import {useEffect} from 'react';

/**
 * Fades in every `.reveal` element the first time it scrolls into view.
 * Elements can set `style={{transitionDelay}}` to stagger.
 */
export const useReveal = () => {
  useEffect(() => {
    const root = document.documentElement;
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));

    if (!('IntersectionObserver' in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {threshold: 0.12, rootMargin: '0px 0px -40px 0px'},
    );

    // Anything already on screen is shown straight away, so there is no flash on load.
    elements.forEach(el => {
      const {top} = el.getBoundingClientRect();
      if (top < window.innerHeight) {
        el.classList.add('is-visible');
      } else {
        observer.observe(el);
      }
    });
    root.classList.add('reveal-ready');

    return () => {
      observer.disconnect();
      root.classList.remove('reveal-ready');
    };
  }, []);
};
