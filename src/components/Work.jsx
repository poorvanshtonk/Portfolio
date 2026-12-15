import Scanner from './Scanner.jsx';

export default function Work() {
  return (
<section id="s3" data-w="3"><h2>Selected work</h2>
<div className="grid"><article className="card a wide"><div className="art" aria-hidden="true"></div>
<div className="txt"><small>Startup community</small><h3>Collabrio</h3>
<p>A startup operating system helping founders, builders, and operators discover opportunities, form teams, and execute faster.</p>
<div className="card-tags"><span>React</span><span>Supabase</span><span>Startup OS</span><span className="tag-accent">In progress</span></div>
<a href="https://collabrio.in" target="_blank" rel="noopener">Visit Collabrio</a></div>
</article>
<article className="card c"><div className="art" aria-hidden="true"></div>
<div className="txt"><small>Local AI</small><h3>Nexa-AI</h3>
<p>A full-stack chat interface for locally hosted LLMs, built with React, Flask, and Ollama for private, offline AI workflows.</p>
<div className="card-tags"><span>React</span><span>Flask</span><span>Ollama</span><span className="tag-accent">In progress</span></div>
<a href="https://github.com/poorvanshtonk/Nexa-AI" target="_blank" rel="noopener">View code</a></div>
</article>
<article className="card b"><div className="art" aria-hidden="true"></div>
<div className="txt"><small>AI security</small><h3>SFRAA</h3>
<p>An agentic AI trust framework focused on reliability, risk assessment, and behaviour analysis.</p>
<div className="card-tags"><span>Agentic AI</span><span>Security</span><span className="tag-paused">Paused</span></div>
<a href="https://github.com/poorvanshtonk/SFRAA" target="_blank" rel="noopener">View code</a></div>
</article>
<article className="card d wide"><div className="art" aria-hidden="true"></div>
<div className="txt"><small>Web security</small><h3>Phishing URL Detector</h3>
<p>A high-level scanner that flags web addresses as safe, suspicious, or phishing — built as an initial pass, with plans to deepen detection when time permits.</p>
<div className="card-tags"><span>Cybersecurity</span><span>Python</span><span className="tag-accent">Interactive demo</span></div>
<Scanner />
<a href="https://github.com/poorvanshtonk/Phishing-URL-Detector" target="_blank" rel="noopener">View code</a></div>
</article>
<article className="card c"><div className="art" aria-hidden="true"></div>
<div className="txt"><small>First startup · Legal tech</small><h3>Verdicto</h3>
<p>My first startup attempt — built to simplify legal document scanning and analysis. It didn’t work out and is now paused, but it taught me a lot.</p>
<div className="card-tags"><span>Document AI</span><span className="tag-paused">Paused</span></div>
</div>
</article>
<article className="card e"><div className="art" aria-hidden="true"></div>
<div className="txt"><small>First web project</small><h3>Festify</h3>
<p>My very first web project — an early e-commerce storefront built while learning the fundamentals of the web.</p>
<div className="card-tags"><span>E-Commerce</span><span>JavaScript</span></div>
<a href="https://github.com/poorvanshtonk/Festify" target="_blank" rel="noopener">View code</a></div>
</article>
<article className="card g"><div className="art" aria-hidden="true"></div>
<div className="txt"><small>First Node.js project</small><h3>Calculator</h3>
<p>My very first Node.js project — the small build where my backend journey kicked off.</p>
<div className="card-tags"><span>Node.js</span><span>JavaScript</span></div>
<a href="https://github.com/poorvanshtonk/Calculator" target="_blank" rel="noopener">View code</a></div>
</article>
</div>
</section>
  );
}
