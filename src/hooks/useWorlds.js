import { useEffect } from 'react';
import { state } from './state.js';

// Scroll-driven world transitions. Each section has its own entrance.
export function useWorlds() {
  useEffect(() => {
    const ac = new AbortController();
    const on = (type, fn, opts) => window.addEventListener(type, fn, { ...opts, signal: ac.signal });
    const secs = [...document.querySelectorAll('section')];
    const worlds = [...document.querySelectorAll('.world')];
    const navLinks = [...document.querySelectorAll('header nav a')];
    const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
    state.near = 0;
    let rafId = 0;
    let prevNear = -1;

    const mark = () => {
      rafId = 0;
      state.near = 0;
      const h = innerHeight;
      const compact = innerWidth <= 800;

      if (compact) {
        // Mobile-only: bespoke GPU-composited per-section choreography + strict theme isolation.
        const easeOut = (t) => 1 - Math.pow(1 - t, 3);
        const prog = (el, start = 0.96, span = 0.34) => {
          if (still) return 1;
          const top = el.getBoundingClientRect().top;
          return easeOut(Math.max(0, Math.min(1, (h * start - top) / (h * span))));
        };

        secs.forEach((sec, i) => {
          const top = sec.getBoundingClientRect().top;
          if (top <= 60) state.near = i;

          // Keep section wrappers clean; animate titles and items individually for silky 60fps.
          [...sec.children].forEach((c) => {
            const st = c.style;
            st.opacity = '';
            st.visibility = '';
            st.transform = '';
            st.filter = '';
            st.clipPath = '';
            st.letterSpacing = '';
          });

          if (i === 0) return;

          // Section heading entrance (unique per section)
          const h2 = sec.querySelector('h2');
          if (h2) {
            const hk = prog(h2, 0.94, 0.28);
            h2.style.opacity = String(0.15 + 0.85 * hk);
            if (i === 2) {
              // Journey title: crisp slide-up + subtle scale pop
              h2.style.transform = hk < 0.996 ? `translate3d(0,${(1 - hk) * 26}px,0) scale(${0.95 + 0.05 * hk})` : '';
            } else if (i === 4) {
              // Toolkit title: technical slide from left
              h2.style.transform = hk < 0.996 ? `translate3d(${(1 - hk) * -28}px,0,0)` : '';
            } else {
              h2.style.transform = hk < 0.996 ? `translate3d(0,${(1 - hk) * 22}px,0)` : '';
            }
          }

          if (i === 1) {
            // About: sculpted portrait rise + copy settle
            const me = sec.querySelector('.me');
            if (me) {
              const mk = prog(me, 0.95, 0.34);
              me.style.opacity = String(0.2 + 0.8 * mk);
              me.style.transform = mk < 0.996 ? `translate3d(0,${(1 - mk) * 24}px,0) scale(${0.94 + 0.06 * mk})` : '';
            }
          } else if (i === 2) {
            // Journey: blocks glide smoothly right -> left as you scroll
            sec.querySelectorAll('.role').forEach((el) => {
              const k = prog(el, 0.96, 0.34);
              el.style.opacity = String(0.15 + 0.85 * k);
              el.style.transform = k < 0.996 ? `translate3d(${(1 - k) * 64}px,0,0)` : '';
            });
          } else if (i === 3) {
            // Selected work: 3D depth pop-in scale
            sec.querySelectorAll('.card').forEach((c) => {
              const k = prog(c, 0.97, 0.32);
              c.style.opacity = String(0.2 + 0.8 * k);
              c.style.transform = k < 0.996 ? `translate3d(0,${(1 - k) * 28}px,0) scale(${0.93 + 0.07 * k})` : '';
            });
          } else if (i === 4) {
            // Toolkit: alternating left / right engineering lock-in
            sec.querySelectorAll('.tk-panel').forEach((el, j) => {
              const k = prog(el, 0.97, 0.3);
              const dir = j % 2 === 0 ? -1 : 1;
              el.style.opacity = String(0.2 + 0.8 * k);
              el.style.transform = k < 0.996 ? `translate3d(${dir * (1 - k) * 40}px,0,0)` : '';
            });
          } else if (i === 5) {
            // Learning & Beyond: soft editorial paper unfold
            sec.querySelectorAll('.beyond-card').forEach((el) => {
              const k = prog(el, 0.97, 0.34);
              el.style.opacity = String(0.2 + 0.8 * k);
              el.style.transform = k < 0.996 ? `perspective(900px) rotateX(${(1 - k) * 7}deg) translate3d(0,${(1 - k) * 24}px,0)` : '';
            });
          } else if (i === 6) {
            // Contact: grand finale lift
            const hero = sec.querySelector('.contact-hero');
            if (hero) {
              const k = prog(hero, 0.95, 0.32);
              hero.style.opacity = String(0.2 + 0.8 * k);
              hero.style.transform = k < 0.996 ? `translate3d(0,${(1 - k) * 24}px,0) scale(${0.97 + 0.03 * k})` : '';
            }
          }
        });
        worlds.forEach((w) => {
          w.style.clipPath = '';
          w.style.opacity = '';
        });
      } else {
        // Clear any mobile-only item transforms when on desktop
        document.querySelectorAll('section h2, .me, .role, .tk-panel, .beyond-card, .contact-hero').forEach((el) => {
          if (el.style.transform || el.style.opacity) {
            el.style.transform = '';
            el.style.opacity = '';
          }
        });
        const open = secs.map((sec, i) => {
          const top = sec.getBoundingClientRect().top;
          if (top < h * 0.4) state.near = i;
          return i ? Math.max(0, Math.min(1, (h * 0.75 - top) / (h * 0.65))) : 1;
        });

        secs.forEach((sec, i) => {
          const k = open[i];
          const next = open[i + 1] || 0;
          const e = k * k * (3 - 2 * k);
          const r = (1 - e) * 100;

          if (i) {
            worlds[i].style.opacity = '1';
            worlds[i].style.clipPath = still ? (k > 0.5 ? 'none' : 'inset(100%)') : k >= 1 ? 'none' : [
              '',
              `polygon(0 0,${e * 140}% 0,${e * 140 - 40}% 100%,0 100%)`,
              `circle(${e * 80}% at 50% 50%)`,
              `inset(0 ${r / 2}%)`,
              `inset(0 0 ${r}% 0)`,
              `inset(0 0 0 ${r}%)`,
              `inset(${r / 2}% 0)`,
            ][i];
          }

          const q = Math.max(0, Math.min(1, (k - 0.55) / 0.45));
          const out = Math.max(0, 1 - next / 0.35);
          const m = still ? 0 : 1 - q;

          [...sec.children].forEach((c) => {
            const st = c.style;
            st.opacity = String((still ? +(k > 0.5) : Math.min(1, q * 1.6)) * out);
            st.visibility = (still ? k > 0.5 : q > 0) && out ? '' : 'hidden';
            st.transform = !m ? '' : [
              '',
              `translateX(${-m * 140}px)`,
              `scale(${1 - m * 0.3})`,
              '',
              '',
              `rotate(${-m * 5}deg) translateY(${-m * 90}px)`,
              '',
            ][i];
            st.filter = m && (i === 2 || i === 6) ? `blur(${m * 14}px)` : '';
            st.clipPath = m && i === 4 ? `inset(-10% ${m * 100}% -10% 0)` : '';
            st.letterSpacing = m && i === 6 ? `${m * 0.12}em` : '';
          });

          if (i === 3) {
            sec.querySelectorAll('.card').forEach((c, j) => {
              const x = still ? 1 : Math.max(0, Math.min(1, q * 2.2 - j * 0.18));
              c.style.transform = x < 1 ? `perspective(900px) rotateY(${(1 - x) * 90}deg)` : '';
              c.style.opacity = String(x);
            });
          }
        });
      }

      if (state.near !== prevNear) {
        prevNear = state.near;
        document.body.dataset.w = state.near;
        navLinks.forEach((a) => a.classList.toggle('on', a.hash === '#s' + state.near));
      }
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(mark);
    };

    on('scroll', schedule, { passive: true });
    on('resize', schedule);
    mark();

    return () => {
      ac.abort();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);
}
