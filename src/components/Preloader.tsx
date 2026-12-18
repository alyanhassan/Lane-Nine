import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, reduced, scrollState } from '../lib/smooth';

export default function Preloader() {
  const [done, setDone] = useState(reduced);
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reduced) return;
    document.documentElement.classList.add('is-loading');
    scrollState.lenis?.stop();
    return () => {
      document.documentElement.classList.remove('is-loading');
      scrollState.lenis?.start();
    };
  }, []);

  useLayoutEffect(() => {
    if (reduced || done) return;
    const obj = { v: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.documentElement.classList.remove('is-loading');
          scrollState.lenis?.start();
          ScrollTrigger.refresh();
          setDone(true);
        },
      });
      tl.to(obj, {
        v: 100,
        duration: 2.4,
        ease: 'power2.inOut',
        onUpdate: () => {
          if (num.current) num.current.textContent = String(Math.round(obj.v)).padStart(2, '0');
        },
      }, 0)
        .fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, duration: 2.4, ease: 'power2.inOut' }, 0)
        .to(root.current, { yPercent: -100, duration: 1, ease: 'expo.inOut' }, 2.4);
    }, root);
    return () => ctx.revert();
  }, [done]);

  if (done) return null;

  return (
    <div className="pl" ref={root} aria-hidden="true">
      <div className="pl__center">
        <span className="pl__mark">Lane Nine</span>
        <span className="pl__count" ref={num}>00</span>
      </div>
      <span className="pl__credit">Made by ALYANHASSAN</span>
      <span className="pl__bar" ref={bar} />
    </div>
  );
}
