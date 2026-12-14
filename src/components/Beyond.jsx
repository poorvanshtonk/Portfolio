import nstLogo from '../logos/NST Logo.svg';
import ruLogo from '../logos/RU Logo.svg';

export default function Beyond() {
  return (
<section id="s5" data-w="5"><h2>Learning and beyond</h2>
<div className="cols"><div><h3>Education</h3>
<p><b>B.Tech, Computer Science and AI</b>2025 to 2029</p>
<div className="education-logos" role="group" aria-label="University websites">
<a href="https://www.newtonschool.co/newton-school-of-technology-nst/home" target="_blank" rel="noopener noreferrer">
<img src={nstLogo} alt=""/><span>Newton School of Technology</span>
</a>
<a href="https://rishihood.edu.in/" target="_blank" rel="noopener noreferrer">
<img src={ruLogo} alt=""/><span>Rishihood University</span>
</a>
</div>
<p><b>Class XII</b>Krist Jayanti School, 2024 to 2025</p>
<p><b>Class X</b>Krist Jayanti School, 2022 to 2023</p>
</div>
<div><h3>Certifications and programs</h3>
<p><b>AWS Academy Cloud Architecting</b>60 hours, March 2026</p>
<p><b>Google Cloud Technical Series</b>Attended, January 2026</p>
<p><b>Gen AI Exchange Hackathon</b>Participant, Hack2Skill, January 2026</p>
<p><b>Advent of Cyber</b>24-day TryHackMe challenge, December 2025</p>
<p><b>Illuminate Entrepreneurship Bootcamp</b>E-Cell IIT Bombay, December 2025</p>
</div>
<div><h3>Beyond code</h3>
<p><b>Head Boy, twice</b>2021 to 2022 and 2023 to 2024.</p>
<p><b>Debate and public speaking</b>Top 3% in an inter-school debate; first place in school debate and speech.</p>
<p><b>Events and content</b>Led video, presentations and digital content.</p>
<p><b>Exhibition project</b>Built and presented a working model.</p>
</div>
</div>
</section>
  );
}
