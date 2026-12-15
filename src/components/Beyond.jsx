import nstLogo from '../logos/NST Logo.svg';
import ruLogo from '../logos/RU Logo.svg';
import kjsLogo from '../logos/KJS Logo.png';
import awsLogo from '../logos/AWS Logo.svg';
import gcloudLogo from '../logos/GoogleCloud Logo.svg';
import hack2skillLogo from '../logos/Hack2Skill Logo.svg';
import tryhackmeLogo from '../logos/TryHackMe Logo.svg';
import iitbLogo from '../logos/IITB Logo.svg';

export default function Beyond() {
  return (
<section id="s5" data-w="5">
<h2>Learning and beyond</h2>
<div className="cols beyond-grid">
  <div className="beyond-card">
    <span className="beyond-kicker">01 / Academic</span>
    <h3>Education</h3>

    <div className="edu-entry">
      <div className="edu-head">
        <b>B.Tech, Computer Science &amp; AI</b>
        <small>2025 – 2029</small>
      </div>
      <div className="education-logos" role="group" aria-label="University websites">
        <a href="https://www.newtonschool.co/newton-school-of-technology-nst/home" target="_blank" rel="noopener noreferrer">
          <img src={nstLogo} alt="" />
          <span>Newton School of Technology</span>
        </a>
        <a href="https://rishihood.edu.in/" target="_blank" rel="noopener noreferrer">
          <img src={ruLogo} alt="" />
          <span>Rishihood University</span>
        </a>
      </div>
    </div>

    <div className="edu-entry edu-entry--school">
      <div className="school-classes">
        <div>
          <b>Class XII</b>
          <small>2024 – 2025</small>
        </div>
        <div>
          <b>Class X</b>
          <small>2022 – 2023</small>
        </div>
      </div>
      <div className="education-logos education-logos--school" role="group" aria-label="School website">
        <a href="http://www.kristjayantischool.com/" target="_blank" rel="noopener noreferrer">
          <img src={kjsLogo} alt="" />
          <span>Krist Jayanti School</span>
        </a>
      </div>
    </div>
  </div>

  <div className="beyond-card">
    <span className="beyond-kicker">02 / Credentials</span>
    <h3>Certifications &amp; programs</h3>
    <div className="cert-list">
      <div className="cert-item">
        <span className="cert-logo"><img src={awsLogo} alt="" /></span>
        <b>AWS Academy Cloud Architecting</b>
        <small>60 hours · March 2026</small>
      </div>
      <div className="cert-item">
        <span className="cert-logo"><img src={gcloudLogo} alt="" /></span>
        <b>Google Cloud Technical Series</b>
        <small>Attended · January 2026</small>
      </div>
      <div className="cert-item">
        <span className="cert-logo"><img src={hack2skillLogo} alt="" /></span>
        <b>Gen AI Exchange Hackathon</b>
        <small>Participant, Hack2Skill · January 2026</small>
      </div>
      <div className="cert-item">
        <span className="cert-logo"><img src={tryhackmeLogo} alt="" /></span>
        <b>Advent of Cyber</b>
        <small>24-day TryHackMe challenge · December 2025</small>
      </div>
      <div className="cert-item">
        <span className="cert-logo"><img src={iitbLogo} alt="" /></span>
        <b>Illuminate Entrepreneurship Bootcamp</b>
        <small>E-Cell IIT Bombay · December 2025</small>
      </div>
    </div>
  </div>

  <div className="beyond-card">
    <span className="beyond-kicker">03 / Leadership</span>
    <h3>Beyond code</h3>
    <div className="beyond-list">
      <div className="beyond-item beyond-item--logo">
        <span className="cert-logo"><img src={kjsLogo} alt="" /></span>
        <div className="edu-head">
          <b>Head Boy, twice</b>
          <small>2021–22 · 2023–24</small>
        </div>
        <p>Elected student leader across two academic terms.</p>
      </div>
      <div className="beyond-item">
        <b>Debate and public speaking</b>
        <p>Top 3% in an inter-school debate; first place in school debate and speech.</p>
      </div>
      <div className="beyond-item">
        <b>Events and content</b>
        <p>Led video, presentations and digital content.</p>
      </div>
      <div className="beyond-item">
        <b>Exhibition project</b>
        <p>Built and presented a working model.</p>
      </div>
    </div>
  </div>
</div>
</section>
  );
}
