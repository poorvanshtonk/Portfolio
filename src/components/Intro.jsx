import { useEffect, useRef } from 'react';
import { runIntro } from '../utils/intro.js';

// Opening screen. Click or press any key to skip.
export default function Intro() {
  const ref = useRef(null);
  useEffect(() => runIntro(ref.current), []);

  return (
    <div ref={ref} className="intro" aria-hidden="true">
      <i /><i /><hr /><div className="mid"><p className="name">Poorvansh Tonk</p><p className="word">Curious.</p><div className="bar"><b /></div><p className="num">000</p></div>
    </div>
  );
}
