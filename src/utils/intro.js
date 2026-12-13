export function runIntro(el) {
  const q = (s) => el.querySelector(s);
  const root = document.documentElement;
  const name = 'Poorvansh Tonk';
  const words = ['Curious.', 'Builder.', 'Founder.', 'Welcome.'];
  const glyphs = 'ABCDEFGHJKLMNPRSTUVXYZ0123456789#%&/<>';
  const timers = [];
  let raf = 0, start = 0, opened = false;
  function open() {
    if (opened) return;
    opened = true;
    cancelAnimationFrame(raf);
    q('.name').textContent = name;
    el.classList.add('open');
    root.style.overflow = '';
    timers.push(setTimeout(() => el.classList.add('gone'), 1600));
  }
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) {
    el.classList.add('gone');
    return () => {};
  }
  el.classList.remove('open', 'gone');
  root.style.overflow = 'hidden';
  el.addEventListener('click', open);
  window.addEventListener('keydown', open);
  function frame(now) {
    start = start || now;
    const p = Math.min(1, (now - start) / 2600);
    const fixed = Math.floor(p * 1.15 * name.length);
    q('.name').textContent = [...name]
      .map((c, i) => (i < fixed || c === ' ' ? c : glyphs[Math.floor(Math.random() * glyphs.length)]))
      .join('');
    q('.word').textContent = words[Math.min(3, Math.floor(p * 4))];
    q('.bar b').style.transform = `scaleX(${p})`;
    q('.num').textContent = String(Math.round(p * 100)).padStart(3, '0');
    if (p < 1) raf = requestAnimationFrame(frame);
    else timers.push(setTimeout(open, 450));
  }
  raf = requestAnimationFrame(frame);
  return () => {
    cancelAnimationFrame(raf);
    timers.forEach(clearTimeout);
    el.removeEventListener('click', open);
    window.removeEventListener('keydown', open);
    root.style.overflow = '';
  };
}
