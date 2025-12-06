import preetiPhoto from "./assets/preeti.jpg";

function Research() {
  return (
    <main>
      {/* PAGE HERO */}
      <section className="reveal">
        <div className="section-header">
          <div className="section-title">
            <span>Research &amp; Publications</span>
            <div className="section-title-badge">
              Antenna Design · Machine Learning · Ph.D. Work
            </div>
          </div>
          <div className="section-subtitle">
            Focused on antenna design and optimisation supported by machine
            learning techniques, along with publications and conference
            contributions in related ECE domains.
          </div>
        </div>

        <div className="grid-two">
          {/* Profile + affiliations */}
          <article className="card">
            <img
              src={preetiPhoto}
              alt="Preeti Kundu"
              className="profile-photo"
            />
            <h3 className="card-title" style={{ justifyContent: "center" }}>
              <span></span> Preeti Kundu
            </h3>
            <p className="card-text">
              Assistant Professor, Department of Electronics &amp; Communication
              Engineering, Maryland Institute of Technology &amp; Management
              (MITM), Galudih, Jharkhand, and Ph.D. Scholar in Electronics and
              Communication Engineering at National Institute of Technology
              (NIT) Jamshedpur.
            </p>

            <ul className="list">
              <li>
                <strong>Current Position:</strong> Assistant Professor, ECE,
                MITM, Galudih (11+ years of teaching experience).
              </li>
              <li>
                <strong>Research Enrolment:</strong> Ph.D. (ECE), NIT
                Jamshedpur.
              </li>
              <li>
                <strong>Primary Area:</strong> Antenna Design &amp; Optimisation.
              </li>
              <li>
                <strong>Additional Focus:</strong> Machine Learning-based
                performance improvement for antenna / RF systems, wireless
                communication and IoT applications.
              </li>
            </ul>
          </article>

          {/* Ph.D. Research Overview */}
          <article className="card">
            <h3 className="card-title">
              <span></span> Ph.D. Research Overview
            </h3>
            <p className="card-text">
              The core of the Ph.D. research lies in designing and optimising
              antennas, with emphasis on improving performance through advanced
              techniques, including machine learning and modern optimisation
              algorithms.
            </p>
            <ul className="list">
              <li>
                <strong>Working Theme:</strong> Design, analysis and optimisation
                of antennas for specific wireless / IoT / communication
                scenarios (e.g., compact, wideband or application-specific
                antennas).
              </li>
              <li>
                <strong>Key Objectives:</strong> To enhance antenna parameters
                such as gain, bandwidth, efficiency and radiation pattern
                characteristics using both classical and ML-driven methods.
              </li>
              <li>
                <strong>Methodology:</strong> Electromagnetic simulation,
                parametric studies, use of ML models to predict / tune antenna
                performance, and validation through comparative analysis or
                prototypes.
              </li>
              <li>
                <strong>Expected Outcomes:</strong> High-quality publications,
                optimised antenna designs for modern communication systems, and
                guidelines for ML-supported antenna engineering.
              </li>
            </ul>
          </article>
        </div>
      </section>

      {/* JOURNAL PUBLICATIONS */}
      <section className="reveal">
        <div className="section-header">
          <div className="section-title">
            <span>Journal Publications</span>
            <div className="section-title-badge">Peer-reviewed Articles</div>
          </div>
         {/* <div className="section-subtitle">
            Replace the placeholders below with actual details (authors, title,
            journal name, volume, issue, year, pages, indexing – SCI / Scopus /
            UGC Care, etc.) when available.
          </div>*/}
        </div>

        <article className="card">
          <ul className="list">
            <li>
              <strong>[J1]</strong> Author1, Author2,{" "}
              <strong>Preeti Kundu</strong>, &quot;Title of antenna design and
              machine learning based journal article,&quot;{" "}
              <em>Journal Name</em>, vol. xx, no. xx, pp. xxx–xxx, Year (Index:
              SCI / Scopus / UGC Care).
            </li>
            <li>
              <strong>[J2]</strong> Author1, <strong>Preeti Kundu</strong>,
              &quot;Title of an article on wireless / IoT antenna system,&quot;{" "}
              <em>International / National Journal</em>, Year.
            </li>
          {/* <li>
              <strong>[J3] To be updated</strong> – This placeholder can be
              replaced when new antenna / ML-related articles are accepted or
              published.
            </li>*/}
          </ul>
        </article>
      </section>

      {/* CONFERENCE PUBLICATIONS */}
      <section className="reveal">
        <div className="section-header">
          <div className="section-title">
            <span>Conference Presentations</span>
            <div className="section-title-badge">
              International &amp; National Conferences
            </div>
          </div>
         {/* <div className="section-subtitle">
            This section lists conference papers, presentations and proceedings.
            As more work is presented, the entries can be expanded and grouped.
          </div>*/}
        </div>

        <article className="card">
          <ul className="list">
            <li>
              <strong>[C1]</strong> Author1, Author2,{" "}
              <strong>Preeti Kundu</strong>, &quot;Title of antenna / RF
              conference paper,&quot; in{" "}
              <em>
                Proceedings of ABC International Conference on Antennas and
                Propagation / Communication
              </em>
              , City, Country, Year.
            </li>
            <li>
              <strong>[C2]</strong> <strong>Preeti Kundu</strong>, Author2,
              &quot;Paper title related to IoT or wireless antenna system,&quot;{" "}
              in{" "}
              <em>
                National Conference on Emerging Trends in Electronics and
                Communication
              </em>
              , Institute Name, City, Year.
            </li>
            <li>
              <strong>[C3] To be updated</strong> – Add new conferences as and
              when papers are accepted.
            </li>
          </ul>
        </article>
      </section>

      {/* WORKSHOPS / FDP / STTP */}
      <section className="reveal">
        <div className="section-header">
          <div className="section-title">
            <span>Workshops, FDPs &amp; STTPs</span>
            <div className="section-title-badge">
              Participation &amp; Organization
            </div>
          </div>
          {/* <div className="section-subtitle">
            A brief summary of Faculty Development Programmes, Short Term
            Training Programmes and workshops attended or organized, especially
            those linked to antenna design, communication and modern ECE tools.
          </div>*/}
        </div>

        <article className="card">
          <ul className="list">
            <li>
              Participated in multiple FDPs / STTPs related to advanced
              communication systems, antenna design, signal processing and
              emerging technologies in ECE (such as 5G, IoT, and AI / ML in
              communication).
            </li>
            <li>
              Involved in organizing / coordinating institute-level workshops
              and student-centric technical events at MITM, Galudih, especially
              in areas of communication, embedded systems and simulation tools.
            </li>
            <li>
              Delivered sessions / acted as resource person for internal
              seminars, project orientations and technical training programmes
              related to ECE and antenna / wireless domains.
            </li>
          </ul>
        </article>
      </section>
    </main>
  );
}

export default Research;


