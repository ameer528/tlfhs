import React, { useEffect, useState } from 'react';

const PHONE = '2347064712450';
const schoolPhoto = '/school-students.webp';

function Icon({ name, size = 20 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  const paths = {
    arrow: <><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    close: <><path d="m18 6-12 12M6 6l12 12"/></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 2.8a2 2 0 0 1-.6 1.9L7.1 10.3a16 16 0 0 0 6.6 6.6l1.9-1.9a2 2 0 0 1 1.9-.6l2.8.5a2 2 0 0 1 1.7 2Z"/>,
    book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16M8 7h8M8 11h8"/></>,
    star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z"/>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    check: <path d="m5 12 4 4L19 6"/>
  };
  return <svg {...common}>{paths[name]}</svg>;
}

function Reveal({ children, className = '', delay = 0 }) {
  return <div className={`reveal ${className}`} style={{ '--delay': `${delay}ms` }}>{children}</div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ parent: '', student: '', classLevel: 'JSS 1', phone: '', message: '' });

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const message = `Hello The Lord's Field High School. I would like to make an admission enquiry.%0AParent/Guardian: ${encodeURIComponent(form.parent)}%0AStudent: ${encodeURIComponent(form.student)}%0AClass: ${encodeURIComponent(form.classLevel)}%0APhone: ${encodeURIComponent(form.phone)}%0AMessage: ${encodeURIComponent(form.message)}`;
    window.open(`https://wa.me/${PHONE}?text=${message}`, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <div className="site-shell">
      <div className="announcement">
        <span>Admissions enquiries are welcome</span>
        <a href={`https://wa.me/${PHONE}`} target="_blank" rel="noreferrer">Speak with our school <Icon name="arrow" size={14} /></a>
      </div>
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="The Lord's Field High School home">
          <span className="brand-mark"><span>LF</span></span>
          <span className="brand-copy"><strong>THE LORD'S FIELD</strong><small>HIGH SCHOOL · IBADAN</small></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          <Icon name={menuOpen ? 'close' : 'menu'} size={23} />
        </button>
        <nav className={menuOpen ? 'nav open' : 'nav'}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#academics" onClick={closeMenu}>Academics</a>
          <a href="#life" onClick={closeMenu}>Student life</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="nav-cta" href="#admissions" onClick={closeMenu}>Admissions <Icon name="arrow" size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image" style={{ backgroundImage: `url(${schoolPhoto})` }} />
          <div className="hero-shade" />
          <div className="hero-grain" />
          <div className="hero-content">
            <div className="eyebrow light"><span /> A PLACE TO LEARN. A PLACE TO GROW.</div>
            <h1>Excellence.<br/><em>Character.</em><br/>Purpose.</h1>
            <p>Shaping young minds with knowledge, confidence and the values to make a difference.</p>
            <div className="hero-actions">
              <a className="button button-gold" href="#admissions">Explore admissions <Icon name="arrow" size={17}/></a>
              <a className="text-link light-link" href="#about">Discover our school <span>↗</span></a>
            </div>
          </div>
          <div className="hero-bottom">
            <span>ODO-ONA · IBADAN, NIGERIA</span>
            <span className="hero-scroll">SCROLL TO EXPLORE <i /></span>
          </div>
          <div className="hero-number">01 <span>/ 04</span></div>
        </section>

        <section className="intro section-pad" id="about">
          <Reveal className="intro-label">
            <span className="eyebrow"><span /> WELCOME TO THE LORD'S FIELD</span>
            <p className="vertical-note">LEARNING WITH PURPOSE</p>
          </Reveal>
          <Reveal className="intro-main" delay={100}>
            <h2>Every great future<br/>begins <em>with a foundation.</em></h2>
            <p className="intro-text">At The Lord's Field High School, we believe education is about more than what happens in a classroom. It is about nurturing curious minds, building strong character and helping every student discover the confidence to pursue their potential.</p>
            <a className="underlined-link" href="#academics">Get to know us <Icon name="arrow" size={16}/></a>
          </Reveal>
          <Reveal className="intro-stamp" delay={180}>
            <div className="stamp-ring"><span>THE LORD'S FIELD</span><b>✦</b><span>HIGH SCHOOL</span></div>
            <small>IBADAN, NIGERIA</small>
          </Reveal>
        </section>

        <section className="statement">
          <div className="statement-inner">
            <Reveal>
              <span className="eyebrow light"><span/> OUR BELIEF</span>
              <h2>Education should<br/>open <em>every door.</em></h2>
            </Reveal>
            <Reveal delay={120}>
              <p>We are committed to creating an environment where students are encouraged to ask questions, embrace learning and grow into thoughtful, responsible individuals.</p>
              <a href="#contact" className="button button-outline">Connect with the school <Icon name="arrow" size={16}/></a>
            </Reveal>
          </div>
          <div className="statement-decoration">LF</div>
        </section>

        <section className="academics section-pad" id="academics">
          <Reveal className="section-heading">
            <div><span className="eyebrow"><span/> THE LEARNING JOURNEY</span><h2>Built for the<br/><em>next chapter.</em></h2></div>
            <p>A strong academic journey is built one lesson, one question and one breakthrough at a time.</p>
          </Reveal>
          <div className="academic-grid">
            <Reveal className="academic-card">
              <span className="card-index">01 / FOUNDATION</span>
              <div className="academic-icon"><Icon name="book" size={25}/></div>
              <h3>Junior Secondary</h3>
              <p>A stage for exploration, strong learning habits and the discovery of new interests.</p>
              <span className="card-foot">JSS 1 – JSS 3 <b>↗</b></span>
            </Reveal>
            <Reveal className="academic-card featured" delay={100}>
              <span className="card-index">02 / PREPARATION</span>
              <div className="academic-icon"><Icon name="star" size={25}/></div>
              <h3>Senior Secondary</h3>
              <p>Focused learning and preparation for the opportunities and responsibilities ahead.</p>
              <span className="card-foot">SS 1 – SS 3 <b>↗</b></span>
            </Reveal>
            <Reveal className="academic-card" delay={200}>
              <span className="card-index">03 / DEVELOPMENT</span>
              <div className="academic-icon"><Icon name="check" size={25}/></div>
              <h3>Beyond the classroom</h3>
              <p>Room to develop confidence, teamwork, creativity and a sense of responsibility.</p>
              <span className="card-foot">WHOLE-STUDENT GROWTH <b>↗</b></span>
            </Reveal>
          </div>
          <p className="demo-note">Academic sections are a starting demo. The school should confirm its curriculum, subjects and programmes before publication.</p>
        </section>

        <section className="student-life" id="life">
          <div className="life-photo"><img src={schoolPhoto} alt="Students of The Lord's Field High School in their school uniforms" /></div>
          <div className="life-copy">
            <Reveal>
              <span className="eyebrow light"><span/> LIFE AT THE LORD'S FIELD</span>
              <h2>Growing<br/>together.<br/><em>Going further.</em></h2>
              <p>School life is made up of shared experiences, friendships, discovery and the everyday moments that help young people find their voice.</p>
              <a href="#contact" className="text-link light-link">Ask us about student life <span>↗</span></a>
            </Reveal>
            <div className="life-caption"><span>THE STUDENT EXPERIENCE</span><span>02 — 04</span></div>
          </div>
        </section>

        <section className="values section-pad">
          <Reveal className="values-heading"><span className="eyebrow"><span/> WHAT GUIDES US</span><h2>More than lessons.<br/><em>A lasting foundation.</em></h2></Reveal>
          <div className="values-list">
            {[
              ['01', 'Knowledge', 'A commitment to learning, curiosity and continuous growth.'],
              ['02', 'Character', 'Respect, responsibility and integrity in the choices we make.'],
              ['03', 'Confidence', 'Encouraging students to express themselves and pursue their goals.']
            ].map(([n, title, body]) => <Reveal className="value-row" key={n}><span>{n}</span><h3>{title}</h3><p>{body}</p><b>↗</b></Reveal>)}
          </div>
        </section>

        <section className="admissions" id="admissions">
          <div className="admissions-orb" />
          <Reveal className="admissions-copy">
            <span className="eyebrow light"><span/> TAKE THE NEXT STEP</span>
            <h2>Your child's<br/><em>next chapter</em><br/>starts here.</h2>
            <p>Have questions about admission? Send an enquiry and our team can help you with the next steps.</p>
            <a className="button button-gold" href="#enquiry">Make an enquiry <Icon name="arrow" size={16}/></a>
          </Reveal>
          <Reveal className="admissions-side" delay={150}>
            <span className="side-number">03</span>
            <p>We welcome conversations with parents and guardians who want to learn more about The Lord's Field High School.</p>
            <a href={`https://wa.me/${PHONE}`} target="_blank" rel="noreferrer">Chat on WhatsApp <Icon name="arrow" size={15}/></a>
          </Reveal>
        </section>

        <section className="enquiry section-pad" id="enquiry">
          <Reveal className="enquiry-heading">
            <span className="eyebrow"><span/> WE'D LOVE TO HEAR FROM YOU</span>
            <h2>Let's start<br/><em>a conversation.</em></h2>
            <p>Complete the enquiry form and continue to WhatsApp to send your details to the school.</p>
            <div className="contact-mini"><Icon name="phone" size={18}/><a href="tel:+2347064712450">+234 706 471 2450</a></div>
          </Reveal>
          <Reveal className="form-wrap" delay={100}>
            {submitted ? <div className="success-state"><div className="success-icon"><Icon name="check" size={30}/></div><h3>Your enquiry is ready.</h3><p>WhatsApp should have opened with your message. If it didn't, contact the school directly.</p><button className="underlined-link" onClick={() => setSubmitted(false)}>Send another enquiry <Icon name="arrow" size={16}/></button></div> :
              <form onSubmit={submit}>
                <div className="form-row">
                  <label>Parent / guardian name<input name="parent" value={form.parent} onChange={update} placeholder="Your full name" required /></label>
                  <label>Student's name<input name="student" value={form.student} onChange={update} placeholder="Student's full name" required /></label>
                </div>
                <div className="form-row">
                  <label>Class of interest<select name="classLevel" value={form.classLevel} onChange={update}><option>JSS 1</option><option>JSS 2</option><option>JSS 3</option><option>SS 1</option><option>SS 2</option><option>SS 3</option><option>Not sure yet</option></select></label>
                  <label>Phone number<input name="phone" value={form.phone} onChange={update} placeholder="Your phone number" required /></label>
                </div>
                <label>How can we help?<textarea name="message" value={form.message} onChange={update} placeholder="Tell us what you'd like to know..." rows="4" /></label>
                <button className="button button-dark" type="submit">Continue to WhatsApp <Icon name="arrow" size={16}/></button>
                <small className="form-disclaimer">This demo form opens WhatsApp. It does not store submissions on a server.</small>
              </form>
            }
          </Reveal>
        </section>

        <section className="contact-strip" id="contact">
          <div><span className="eyebrow light"><span/> FIND THE SCHOOL</span><h2>Come say <em>hello.</em></h2></div>
          <div className="contact-details">
            <p><Icon name="pin" size={18}/> 13, Fatima Street, Odo-Ona, Ibadan, Nigeria.</p>
            <p><Icon name="phone" size={18}/> <a href="tel:+2347064712450">+234 706 471 2450</a></p>
            <a className="map-link" href="https://www.google.com/maps/search/?api=1&query=13+Fatima+Street+Odo-Ona+Ibadan+Nigeria" target="_blank" rel="noreferrer">Open location in Google Maps <Icon name="arrow" size={15}/></a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#home"><span className="brand-mark"><span>LF</span></span><span className="brand-copy"><strong>THE LORD'S FIELD</strong><small>HIGH SCHOOL · IBADAN</small></span></a>
        <p>Excellence. Character. Purpose.</p>
        <span className="copyright">© {new Date().getFullYear()} The Lord's Field High School. All rights reserved.</span>
        <a className="back-top" href="#home" aria-label="Back to top">↑</a>
      </footer>
      <a className="whatsapp-float" href={`https://wa.me/${PHONE}`} target="_blank" rel="noreferrer" aria-label="Chat with the school on WhatsApp">W</a>
    </div>
  );
}

export default App;
