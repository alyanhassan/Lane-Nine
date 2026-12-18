import { useLayoutEffect, useRef } from 'react';
import { stats, type StatItem } from '../content';
import { gsap, reduced } from '../lib/smooth';

function formatStat(item: StatItem, val: number): string {
  if (item.clockHour) {
    const h = Math.round(val) % 24;
    return `${String(h).padStart(2, '0')}:00`;
  }
  if (item.decimals) return `${val.toFixed(item.decimals)}${item.suffix ?? ''}`;
  if (item.comma) return `${Math.round(val).toLocaleString('en-US')}${item.suffix ?? ''}`;
  return `${Math.round(val)}${item.suffix ?? ''}`;
}

export default function Stats() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      const els = gsap.utils.toArray<HTMLElement>('.st__val');
      els.forEach((el, i) => {
        const item = stats[i];
        const obj = { v: item.start ?? 0 };
        gsap.to(obj, {
          v: item.value,
          duration: 1.6,
          ease: 'expo.out',
          scrollTrigger: { trigger: root.current, start: 'top 85%', once: true },
          onUpdate: () => {
            el.textContent = formatStat(item, obj.v);
          },
          onComplete: () => {
            el.textContent = item.display;
          },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="st band" ref={root} aria-label="Club figures">
      <ul className="st__grid">
        {stats.map((s) => (
          <li className="st__item" key={s.label}>
            <span className="st__val">{s.display}</span>
            <span className="st__label">{s.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
