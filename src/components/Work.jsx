import Scanner from './Scanner.jsx';

export default function Work() {
  return (
<section id="s3" data-w="3"><h2>Selected work</h2>
<div className="grid"><article className="card a wide"><div className="art" aria-hidden="true"></div>
<div className="txt"><small>Startup community</small><h3>Collabrio</h3>
<p>A startup operating system that helps founders, builders and operators find opportunities, form teams and execute faster.</p>
<a href="https://collabrio.in" target="_blank" rel="noopener">Visit Collabrio</a></div>
</article>
<article className="card b"><div className="art" aria-hidden="true"></div>
<div className="txt"><small>AI security</small><h3>SFRAA</h3>
<p>Evaluates trust in agentic AI through reliability, risk assessment and behaviour analysis. In development.</p>
<a href="https://github.com/poorvanshtonk/SFRAA" target="_blank" rel="noopener">View code</a></div>
</article>
<article className="card c"><div className="art" aria-hidden="true"></div>
<div className="txt"><small>Local AI</small><h3>Nexa-AI</h3>
<p>A full-stack chatbot for locally hosted models, built with React, Flask and Ollama.</p>
<a href="https://github.com/poorvanshtonk/Nexa-AI" target="_blank" rel="noopener">View code</a></div>
</article>
<article className="card d wide"><div className="art" aria-hidden="true"></div>
<div className="txt"><small>Web security</small><h3>Phishing URL Detector</h3>
<p>Labels web addresses safe, suspicious or phishing.</p>
<Scanner />
<a href="https://github.com/poorvanshtonk/Phishing-URL-Detector" target="_blank" rel="noopener">View code</a></div>
</article>
<article className="card c"><div className="art" aria-hidden="true"></div>
<div className="txt"><small>Legal tech prototype</small><h3>Verdicto</h3>
<p>Simplifies document scanning and analysis.</p>
</div>
</article>
<article className="card e"><div className="art" aria-hidden="true"></div>
<div className="txt"><small>E-commerce</small><h3>Festify</h3>
<p>An e-commerce project.</p>
<a href="https://github.com/poorvanshtonk/Festify" target="_blank" rel="noopener">View code</a></div>
</article>
<article className="card g"><div className="art" aria-hidden="true"></div>
<div className="txt"><small>Where it started</small><h3>Calculator</h3>
<p>My first Node.js project.</p>
<a href="https://github.com/poorvanshtonk/Calculator" target="_blank" rel="noopener">View code</a></div>
</article>
</div>
</section>
  );
}
