import { useState } from "react";
import preetiPhoto from "./assets/preeti.jpg";

function Home() {
  // Contact form state
  const [form, setForm] = useState({
    name: "",
    org: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Contact submit → open Gmail compose
  const handleContactSubmit = (event) => {
    event.preventDefault();

    const { name, org, subject, message } = form;

    const emailTo = "preeti.kundu@mitm.edu.in"; // change if needed

    const fullSubject = `[Academic Enquiry] ${subject}`;

    const bodyLines = [
      "Dear Ms. Preeti Kundu,",
      "",
      message,
      "",
      "Regards,",
      name || "—",
      org ? `Institution / Organization: ${org}` : "",
    ].join("\n");

    const gmailUrl =
      "https://mail.google.com/mail/?view=cm&fs=1" +
      `&to=${encodeURIComponent(emailTo)}` +
      `&su=${encodeURIComponent(fullSubject)}` +
      `&body=${encodeURIComponent(bodyLines)}`;

    window.open(gmailUrl, "_blank");
  };

  return (
    <main>
      {/* HERO */}
      <section id="about" className="reveal">
        <div className="hero">
          <div className="hero-main">
            <div className="hero-pill">
              <span>11+ Years</span> Teaching &amp; Academic Experience
            </div>

            <h1 className="hero-name">Preeti Kundu</h1>
            <div className="hero-role typing">
              Assistant Professor · Electronics &amp; Communication Engineering
            </div>

            <div className="hero-highlight">
              <span>Pursuing Ph.D. (ECE), NIT Jamshedpur</span>
              <span>Primary Research: Antenna Design &amp; ML</span>
              <span>Assistant Professor, MITM Galudih</span>
            </div>

            <p className="hero-text">
              I am an Assistant Professor in Electronics and Communication
              Engineering with over 11 years of experience at Maryland Institute
              of Technology &amp; Management (MITM), Galudih. I am currently
              pursuing my Ph.D. in ECE at the National Institute of Technology
              (NIT) Jamshedpur. My work focuses on antenna design and
              optimisation, supported by machine learning techniques, along with
              teaching core ECE subjects and mentoring student projects that
              connect theory to practical applications.
            </p>

            <div className="hero-actions">
              <a href="#contact" className="btn-primary">
                Invite for Talk / Review
                <span className="btn-icon">✉️</span>
              </a>

              {/* Download CV – put Preeti_Kundu_CV.pdf inside public folder */}
              <a href="/Preeti_Kundu_CV.pdf" download className="btn-ghost">
                Download CV
                <span className="btn-icon">⬇</span>
              </a>
            </div>
          </div>

          <aside className="hero-side">
            <div className="profile-card">
              <div className="profile-orbit"></div>

              {/* Round profile photo */}
              <img
                src={preetiPhoto}
                alt="Preeti Kundu"
                className="profile-photo"
              />

              <div className="profile-meta">
                <div className="meta-tag">Academic Snapshot</div>
                <div className="meta-pill">
                  <span className="meta-pill-dot"></span>
                  <span>Assistant Professor &amp; Ph.D. Scholar</span>
                </div>
              </div>

              <div className="profile-list">
                <div className="profile-chip">
                  <span>Current Role</span>
                  <strong>Assistant Professor, ECE</strong>
                </div>
                <div className="profile-chip">
                  <span>Experience</span>
                  <strong>11+ Years (MITM)</strong>
                </div>
                <div className="profile-chip">
                  <span>Institute</span>
                  <strong>MITM, Galudih</strong>
                </div>
                <div className="profile-chip">
                  <span>Ph.D.</span>
                  <strong>NIT Jamshedpur (Pursuing)</strong>
                </div>
              </div>

              <div className="badge-strip">
                <div className="badge-pill">Antenna Design &amp; ML</div>
                <div className="badge-pill">Outcome-based Education</div>
                <div className="badge-pill">Student Mentoring</div>
                <div className="badge-pill">Research-led Teaching</div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* QUALIFICATIONS & EXPERIENCE */}
      <section id="experience" className="reveal">
        <div className="section-header">
          <div className="section-title">
            <span>Academic Profile</span>
            <div className="section-title-badge">
              Qualifications &amp; Experience
            </div>
          </div>
          <div className="section-subtitle">
            A strong foundation in ECE, ongoing doctoral research in antenna
            design and related areas, and over a decade of full-time teaching
            experience at MITM.
          </div>
        </div>

        <div className="grid-two">
          {/* Qualifications */}
          <article className="card">
            <h3 className="card-title">
              <span></span> Academic Qualifications
            </h3>
            <p className="card-text">
              Formal education in Electronics and Communication Engineering
              complemented by ongoing doctoral research in ECE, enabling
              deep engagement with both foundational and advanced topics.
            </p>

            <ul className="list">
              <li>
                <strong>Ph.D. (ECE) – Pursuing</strong>
                <br />
                National Institute of Technology (NIT) Jamshedpur,
                Jharkhand, India.
              </li>
              <li>
                <strong>M.Tech in Electronics &amp; Communication Engineering</strong>
                <br />
                Specialisation aligned with communication / signal
                processing and modern ECE applications.
              </li>
              <li>
                <strong>B.Tech in Electronics &amp; Communication Engineering</strong>
                <br />
                Core foundations in circuits, devices, communication and
                embedded systems.
              </li>
            </ul>

            <div className="chips-row">
              <div className="chip">Antenna Design &amp; Optimisation</div>
              <div className="chip">Machine Learning for RF / Antenna</div>
              <div className="chip">Wireless Communication</div>
              <div className="chip">Embedded &amp; IoT Systems</div>
            </div>
          </article>

          {/* Experience Timeline */}
          <article className="card">
            <h3 className="card-title">
              <span></span> Teaching &amp; Academic Experience
            </h3>
            <p className="card-text">
              11+ years of continuous classroom and laboratory teaching,
              project supervision, and academic administration in ECE at
              MITM, Galudih.
            </p>

            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-role">
                  Assistant Professor · Department of ECE
                </div>
                <div className="timeline-meta">
                  Maryland Institute of Technology &amp; Management (MITM),
                  Galudih, Jharkhand · 11+ years
                </div>
                <div className="timeline-desc">
                  Teaching core theory and laboratory courses in ECE, guiding
                  mini and major projects, implementing outcome-based education,
                  and supporting accreditation and academic quality processes.
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-role">
                  Academic &amp; Mentoring Roles at MITM
                </div>
                <div className="timeline-meta">
                  Class Mentor · Project Guide · Event Coordinator
                </div>
                <div className="timeline-desc">
                  Mentored multiple batches of students, coordinated technical
                  events and workshops, and supported departmental activities,
                  helping students connect classroom learning with emerging
                  technologies.
                </div>
              </div>

              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-role">
                  Ph.D. Scholar (ECE) · NIT Jamshedpur
                </div>
                <div className="timeline-meta">
                  Research Scholar · National Institute of Technology,
                  Jamshedpur
                </div>
                <div className="timeline-desc">
                  Engaged in antenna design and related ECE research, integrating
                  findings into teaching and student projects to promote a
                  research-oriented learning environment.
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* RESEARCH & TEACHING OVERVIEW */}
      <section id="research" className="reveal">
        <div className="section-header">
          <div className="section-title">
            <span>Research &amp; Teaching</span>
            <div className="section-title-badge">Academic Focus Areas</div>
          </div>
          <div className="section-subtitle">
            Focusing on antenna design, wireless systems and machine
            learning-based optimisation, while teaching core ECE subjects
            that build strong fundamentals.
          </div>
        </div>

        <div className="grid-three">
          {/* Research Interests */}
          <article className="card">
            <h3 className="card-title">
              <span></span> Research Interests
            </h3>
            <p className="card-text">
              Ongoing doctoral research and academic work broadly fit within
              the following areas.
            </p>
            <ul className="pill-list">
              <li>Antenna Design &amp; Optimisation (Primary)</li>
              <li>Machine Learning for Antenna / RF Systems</li>
              <li>Wireless &amp; Mobile Communication</li>
              <li>IoT &amp; Embedded Communication Systems</li>
              <li>Digital Signal Processing</li>
            </ul>
          </article>

          {/* Contributions */}
          <article className="card">
            <h3 className="card-title">
              <span></span> Selected Contributions
            </h3>
            <p className="card-text">
              A snapshot of academic and student-centric activities.
            </p>
            <ul className="list">
              <li>
                Guided multiple UG projects related to antenna design, IoT-based
                wireless monitoring and embedded system prototypes.
              </li>
              <li>
                Involved in research and academic writing in areas related
                to antenna design, signal processing and communication systems.
              </li>
              <li>
                Organized and conducted workshops on MATLAB, simulation tools,
                embedded platforms (Arduino, ARM) and basic IoT architectures.
              </li>
            </ul>
          </article>

          {/* Teaching Portfolio */}
          <article id="teaching" className="card">
            <h3 className="card-title">
              <span></span> Teaching Portfolio
            </h3>
            <p className="card-text">
              Courses handled across undergraduate levels in the ECE
              curriculum.
            </p>
            <ul className="list">
              <li>Signals &amp; Systems, Digital Signal Processing</li>
              <li>Analog &amp; Digital Communication</li>
              <li>Digital Electronics</li>
              <li>Microprocessors &amp; Microcontrollers</li>
              <li>Electronic Devices &amp; Circuits</li>
              <li>
                Laboratories: Communication, DSP, Microprocessor, Project Lab
              </li>
            </ul>
          </article>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="reveal">
        <div className="section-header">
          <div className="section-title">
            <span>Contact</span>
            <div className="section-title-badge">
              Collaborations &amp; Academic Enquiries
            </div>
          </div>
          <div className="section-subtitle">
            Open to academic collaboration, invited talks, project guidance,
            evaluation and research-oriented discussions in ECE and allied
            domains.
          </div>
        </div>

        <div className="contact-grid">
          {/* Contact Info */}
          <div className="contact-card">
            <div className="card-title">
              <span></span> Official Contact
            </div>

            <div className="contact-row">
              <div>
                <div className="contact-label">Primary Email</div>
                <a
                  href="mailto:preeti.kundu@mitm.edu.in"
                  className="contact-link"
                >
                  preeti.kundu@mitm.edu.in
                </a>
              </div>

              <div>
                <div className="contact-label">Alternate Email</div>
                <a
                  href="mailto:preeti.ece.scholar@gmail.com"
                  className="contact-link"
                >
                  preeti.ece.scholar@gmail.com
                </a>
              </div>

              <div>
                <div className="contact-label">Institution</div>
                <span>
                  Department of Electronics &amp; Communication Engineering,
                  <br />
                  Maryland Institute of Technology &amp; Management (MITM),
                  <br />
                  Galudih, Jharkhand, India.
                </span>
              </div>

              <div>
                <div className="contact-label">Research Affiliation</div>
                <span>
                  Ph.D. Scholar (ECE),<br />
                  National Institute of Technology (NIT) Jamshedpur,
                  Jharkhand, India.
                </span>
              </div>
            </div>

            <p className="contact-note">
              For official academic communication, kindly use the institutional
              email and include a clear subject line such as{" "}
              <em>Project Guidance</em>, <em>Collaboration</em> or{" "}
              <em>Research Enquiry</em>.
            </p>
          </div>

          {/* Contact Form */}
          <form
            className="contact-form"
            onSubmit={handleContactSubmit}
            autoComplete="off"
          >
            <div className="card-title">
              <span></span> Quick Message
            </div>
            <p className="card-text">
              Share a brief note about your request. This will open Gmail
              in a new tab with your details pre-filled.
            </p>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="org">Institution / Organization</label>
                <input
                  id="org"
                  name="org"
                  type="text"
                  placeholder="Your college / company (optional)"
                  value={form.org}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="e.g., Invitation for Expert Lecture"
                value={form.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="Briefly describe your request or collaboration idea..."
                value={form.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <div className="form-footer">
              <button type="submit" className="btn-primary">
                Create Email Draft in Gmail
                <span className="btn-icon">➜</span>
              </button>
              <div className="form-hint">
                Opens Gmail compose window in a new tab.  
                No data is stored on a server.
              </div>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Home;

