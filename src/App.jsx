import { useEffect, useMemo, useState } from "react";
import { profileData } from "../profileData";
import profilePhoto from "./assets/profile-photo.jpg";

const studentGroups = [
  ["PhD - Ongoing", "Ph.D. scholars", "Ongoing"],
  ["PhD (submitted/completed)", "Ph.D. alumni", "Completed"],
  ["MS - Ongoing", "M.Tech / MS / B.Tech scholars", "Ongoing"],
  ["MS-Research/MTech(Completed)", "M.Tech / MS alumni", "Completed"],
  ["BTech Projects (Completed)", "B.Tech projects", "Completed"],
  ["Post Doctoral (completed)", "Postdoctoral fellows", "Completed"],
];

function DetailDialog({ title, subtitle, items, open, onClose }) {
  const [query, setQuery] = useState("");
  useEffect(() => {
    if (!open) return undefined;
    const escape = (e) => e.key === "Escape" && onClose();
    document.body.classList.add("dialog-open");
    window.addEventListener("keydown", escape);
    return () => {
      document.body.classList.remove("dialog-open");
      window.removeEventListener("keydown", escape);
    };
<<<<<<< HEAD
  }, [open, onClose]);
  if (!open) return null;
  const visible = items.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase()),
  );
=======
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme-preference', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'intro':
        return (
          <div className="page-section">
            <div className="section-header">
              <h2 className="section-title">Biography</h2>
            </div>

            {profileData.intro.recentEvents && profileData.intro.recentEvents.map((evt, idx) => (
              <div className="announcement-banner" key={idx}>
                <div className="announcement-content">
                  <span className="announcement-badge">Announcements</span>
                  <span>{evt.title}</span>
                </div>
                {evt.link && (
                  <a
                    href={evt.link}
                    className="announcement-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {evt.btnText || 'Details'}
                  </a>
                )}
              </div>
            ))}

            <div className="panel-card">
              {profileData.intro.bio.map((para, idx) => (
                <p className="bio-paragraph" key={idx}>{para}</p>
              ))}
            </div>
          </div>
        );

      case 'research':
        return (
          <div className="page-section">
            <div className="section-header">
              <h2 className="section-title">Research Interests</h2>
            </div>

            <p className="bio-paragraph" style={{ marginBottom: '2.5rem' }}>
              Dr. Sahu's research group is engaged in cutting-edge experimental and numerical thermal-hydraulics research to solve complex cooling problems in next-generation high-performance electronic and nuclear systems.
            </p>

            <div className="grid-2col">
              {profileData.research_interests.map((area, idx) => (
                <div className="info-card" key={idx}>
                  <div className="card-icon-container">
                    <svg className="card-icon" viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-9 15H6v-2h4v2zm0-4H6v-2h4v2zm0-4H6V8h4v2zm9 8h-7v-2h7v2zm0-4h-7v-2h7v2zm0-4h-7V8h7v2z" /></svg>
                  </div>
                  <h3 className="card-title">{area}</h3>
                  <p className="card-desc">Advanced investigation and development within thermal fluid sciences.</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'experience':
        return (
          <Timeline
            educationData={profileData.education}
            experienceData={profileData.experience}
          />
        );

      case 'publications':
        return (
          <PublicationsList
            publicationsData={profileData.publications}
            patentsData={profileData.patents}
          />
        );

      case 'students':
        return (
          <StudentsList studentsData={profileData.students} />
        );

      case 'funding':
        return (
          <div className="page-section">
            <div className="section-header">
              <h2 className="section-title">Projects</h2>
            </div>

            <div className="panel-card" style={{ marginBottom: '2.5rem' }}>
              <h3 className="card-title" style={{ fontSize: '1.4rem', marginBottom: '1.5rem', color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <svg style={{ width: 24, height: 24, fill: 'currentColor' }} viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.9c-.72.73-1.17 1.35-1.17 2.85h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H7c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.04-.42 1.99-1.07 2.75z" /></svg>
                Sponsored Research Projects
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {profileData.projects.map((project, idx) => (
                  <div className="info-card" key={idx} style={{ padding: '1.2rem 1.5rem', minHeight: 'auto' }}>
                    <div style={{ fontSize: '0.98rem', color: 'var(--text-primary)', lineHeight: '1.6' }}>
                      {project}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        );

      case 'courses':
        return (
          <div className="page-section">
            <div className="section-header">
              <h2 className="section-title">Courses & Opportunities</h2>
            </div>

            <div className="panel-card" style={{ marginBottom: '2.5rem' }}>
              <h3 className="card-title" style={{ fontSize: '1.4rem', marginBottom: '1.5rem', color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                Courses Instructed
              </h3>

              <div className="grid-2col">
                {profileData.courses.map((course, idx) => {

                  const parts = course.split(':');
                  const code = parts[0]?.trim();
                  const name = parts.slice(1).join(':')?.trim() || course;

                  return (
                    <div className="info-card" key={idx} style={{ padding: '1.2rem 1.5rem' }}>
                      {parts.length > 1 && (
                        <div className="student-degree-badge" style={{ background: 'var(--accent-glow)', color: 'var(--accent-primary)', borderColor: 'rgba(16, 185, 129, 0.2)', marginBottom: '0.8rem' }}>
                          {code}
                        </div>
                      )}
                      <div style={{ fontSize: '1.05rem', color: 'var(--text-primary)', fontWeight: '600' }}>
                        {name}
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.6rem' }}>
                        Indian Institute of Technology Indore
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="panel-card">
              <h3 className="card-title" style={{ fontSize: '1.4rem', marginBottom: '1.5rem', color: 'var(--accent-secondary)', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                Internships & Open Positions
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {profileData.internship.map((pos, idx) => (
                  <div
                    className="announcement-banner"
                    key={idx}
                    style={{
                      background: 'linear-gradient(135deg, rgba(20, 184, 166, 0.08), rgba(59, 130, 246, 0.08))',
                      borderColor: 'rgba(20, 184, 166, 0.2)',
                      animation: 'none',
                      margin: 0
                    }}
                  >
                    <div className="announcement-content" style={{ fontSize: '0.98rem' }}>
                      <span className="announcement-badge" style={{ background: 'var(--accent-secondary)' }}>Opening</span>
                      <span>{pos}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'activities':
        return (
          <div className="page-section">
            <div className="section-header">
              <h2 className="section-title">Fellowships and Awards</h2>
            </div>

            <div className="panel-card">
              <h3 className="card-title" style={{ fontSize: '1.4rem', marginBottom: '1.5rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                Professional Activities & Memberships
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {profileData.activities.map((act, idx) => (
                  <div className="info-card" key={idx} style={{ padding: '1.2rem 1.5rem', minHeight: 'auto' }}>
                    <div style={{ fontSize: '0.98rem', color: 'var(--text-primary)', lineHeight: '1.6' }}>
                      {act}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

>>>>>>> ce55381d074bfe1b167660e76ce96a512839c65f
  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className="detail-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-title"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="dialog-heading">
          <div>
            <p className="eyebrow">Detailed record</p>
            <h2 id="detail-title">{title}</h2>
            <p>{subtitle}</p>
          </div>
          <button
            className="close-button"
            onClick={onClose}
            aria-label="Close detail panel"
          >
            Close
          </button>
        </div>
        <div className="dialog-scroll">
          <label className="search-label">
            Search this record
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by keyword, year or name"
            />
          </label>
          <p className="results-note">
            {visible.length} {visible.length === 1 ? "entry" : "entries"}
          </p>
          <ol className="detail-list">
            {visible.map((item, index) => (
              <li key={`${item}-${index}`}>{item}</li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}

function RecordButton({ label, count, description, onClick }) {
  return (
    <button className="record-button reveal" onClick={onClick}>
      <span className="record-count">{count}</span>
      <span>
        <strong>{label}</strong>
        <small>{description}</small>
      </span>
      <span className="arrow">View</span>
    </button>
  );
}

export default function App() {
  const [dialog, setDialog] = useState(null);
  const journals = profileData.publications["International Journals"] || [];
  const conferences = [
    ...(profileData.publications["International Conferences"] || []),
    ...(profileData.publications["National Conferences"] || []),
  ];
  const dialogData = useMemo(
    () =>
      dialog && {
        title: dialog.label,
        subtitle: `${dialog.items.length} ${dialog.type === "publications" ? "publications" : "entries"}`,
        items: dialog.items,
      },
    [dialog],
  );
  const open = (label, items, type = "record") =>
    setDialog({ label, items, type });
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#top">
          <img src="/IITI_Logo.svg" className="logo" alt="IIT Indore" />
          <span>· IIT Indore</span>
        </a>
<nav aria-label="Primary navigation">
  <button onClick={() => scrollTo("about")}>About</button>
  <button onClick={() => scrollTo("research")}>Research</button>
  <button onClick={() => scrollTo("experience")}>Experience</button>
  <button onClick={() => scrollTo("publications")}>Publication</button>
  <button onClick={() => scrollTo("students")}>Students</button>
  <button onClick={() => scrollTo("courses")}>Courses</button>
  <button onClick={() => scrollTo("projects")}>Projects</button>
  <button onClick={() => scrollTo("awards")}>Fellowships and Awards</button>
  <button onClick={() => scrollTo("contact")}>Contact</button>
</nav>

      </header>
      <main id="top">
        <section className="hero">
          <div className="hero-image" aria-hidden="true" />
          <div className="hero-shade" />
          {/* <div className="hero-content">
            <p className="eyebrow hero-eyebrow">
              Indian Institute of Technology Indore
            </p>
            <h1>Prof. Santosh K. Sahu</h1>
            <p className="hero-role">
              Professor, Department of Mechanical Engineering
            </p>
            <p className="hero-lead">
              Thermal systems, energy storage and cooling technologies for
              high-performance engineering applications.
            </p>
            <div className="hero-actions">
              
              <button onClick={() => scrollTo("research")}>
                Explore research
              </button>
            </div>
          </div> */}
        </section>
        {/* <section className="profile-band">
          <img
            src={profilePhoto}
            alt="Prof. Santosh K. Sahu"
            className="profile-photo"
          />
          <div>
            <p className="eyebrow">Academic profile</p>
            <p>
              Professor at IIT Indore; researcher in thermal management, heat
              transfer and phase-change systems.
            </p>
          </div>
          <dl className="quick-facts">
            <div>
              <dt>Since</dt>
              <dd>2009</dd>
            </div>
            <div>
              <dt>Articles</dt>
              <dd>225+</dd>
            </div>
            <div>
              <dt>Patents</dt>
              <dd>{profileData.patents.length}</dd>
            </div>
          </dl>
        </section> */}
        {/* <section className="content-section intro-grid" id="research">
          <div className="reveal">
            <p className="eyebrow">About</p>
          </div>
          <div className="intro-copy reveal">
            <p>{profileData.intro.bio[0]}</p>
            <p>{profileData.intro.bio[1]}</p>
            <button
              className="text-link"
              onClick={() => open("Biography", profileData.intro.bio)}
            >
              Read full biography
            </button>
          </div>
        </section> */}
        <section className="content-section about-grid" id="about">

          {/* LEFT — About + Professor details */}
          <div className="about-heading reveal">

            <p className="eyebrow">About</p>

            {/* Professor details BELOW the heading */}
            <div className="professor-details">

              <img
                src={profilePhoto}
                alt="Prof. Santosh K. Sahu"
                className="about-photo"
              />

              <div>
                <p className="eyebrow">Professor</p>

                <h3>Prof. Santosh K. Sahu</h3>

                <p className="prof-role">
                  Department of Mechanical Engineering
                  <br />
                  Indian Institute of Technology Indore
                </p>
              </div>

            </div>

          </div>


          <div className="about-details intro-copy reveal">
            <p>{profileData.intro.bio[0]}</p>
          </div>

          <div className="about-continuation intro-copy reveal">
            {profileData.intro.bio.slice(1).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <button
              className="text-link"
              onClick={() => open("Biography", profileData.intro.bio)}
            >
              Read full biography
            </button>
          </div>

        </section>
        <section className="content-section research-section" id="research">
          <div className="section-heading reveal">
            <div>
              {/* <p className="eyebrow">Research</p> */}
              {/* <h2>Areas of inquiry</h2> */}
              <h2>Research Areas</h2>
            </div>
            {/* <p>
              Experimental and numerical thermal-hydraulics research addressing
              demanding cooling and energy challenges.
            </p> */}
          </div>
          {/* <div className="research-grid">
            {profileData.research_interests.map((area, index) => (
              <article className="research-card reveal" key={area}>
                <span>0{index + 1}</span>
                <h3>{area}</h3>
              </article>
            ))}
          </div> */}
          <div className="research-list">
            {profileData.research_interests.map((area) => (
              <div className="research-item" key={area}>
                <span className="research-dot">•</span>
                <span>{area}</span>
              </div>
            ))}
          </div>
        </section>
        <section className="content-section compact-section" id="experience">
          <div className="section-heading reveal">
            <div>
              {/* <p className="eyebrow">Academic journey</p> */}
              <h2>Experience</h2>
            </div>
          </div>
          <div className="two-column-records">
            <article className="reveal">
              <h3>Appointments</h3>
              {profileData.experience.slice(0, 3).map((item) => (
                <p key={item}>{item}</p>
              ))}
              <button
                className="text-link"
                onClick={() =>
                  open("Professional experience", profileData.experience)
                }
              >
                View all appointments
              </button>
            </article>
            <article className="reveal">
              <h3>Education</h3>
              {profileData.education.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </article>
          </div>
        </section>
        <section className="content-section feature-section" id="publications">
          <div className="feature-heading reveal">
            {/* <p className="eyebrow">Scholarly work</p> */}
            <h2>Publication</h2>
          </div>
          <div className="record-grid">
            <RecordButton
              label="Journal articles"
              count={journals.length}
              description="Peer-reviewed international journals"
              onClick={() => open("Journal articles", journals, "publications")}
            />
            <RecordButton
              label="Conference papers"
              count={conferences.length}
              description="International and national proceedings"
              onClick={() =>
                open("Conference papers", conferences, "publications")
              }
            />
            <RecordButton
              label="Book chapters"
              count={profileData.publications["Book Chapters"]?.length || 0}
              description="Books and edited volumes"
              onClick={() =>
                open(
                  "Book chapters",
                  profileData.publications["Book Chapters"] || [],
                  "publications",
                )
              }
            />
            <RecordButton
              label="Patents"
              count={profileData.patents.length}
              description="Granted, filed and technology transferred"
              onClick={() => open("Patents", profileData.patents)}
            />
          </div>
        </section>
        <section className="content-section" id="students">
          <div className="section-heading reveal">
            <div>
              {/* <p className="eyebrow">Mentorship</p>  */}
              <h2>Research</h2>
            </div>
          </div>
          <div className="student-grid">
            {studentGroups.map(([key, label, status]) => (
              <RecordButton
                key={key}
                label={label}
                count={profileData.students[key]?.length || 0}
                description={
                  status === "Ongoing"
                    ? "Current research supervision"
                    : "Projects, theses and alumni records"
                }
                onClick={() => open(label, profileData.students[key] || [])}
              />
            ))}
          </div>
        </section>
        <section className="content-section courses-section" id="courses">

          {[
            ["Courses", profileData.courses],
            ["Short-Term Courses", profileData.shortTermCourses],
          ].map(([title, courses]) => (
            <div className="course-group" key={title}>
              <div className="section-heading courses-heading reveal">
                <h2>{title}</h2>
              </div>
              <div className="courses-list reveal">
                {courses.map((course) => (
                  <div className="course-item" key={course}>
                    <span className="course-bullet">•</span>
                    <span>{course}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

        </section>
        {/* <section className="content-section compact-section">
          <div className="section-heading reveal">
            <div>
              <p className="eyebrow">Teaching</p>
              <h2>Courses & opportunities</h2>
            </div>
          </div>
          <div className="two-column-records">
            <article className="reveal">
              <h3>Courses taught</h3>
              <p>{profileData.courses.slice(0, 4).join(" · ")}</p>
              <button
                className="text-link"
                onClick={() => open("Courses taught", profileData.courses)}
              >
                View all courses
              </button>
            </article>
            <article className="reveal">
              <h3>Research opportunities</h3>
              {profileData.internship.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </article>
          </div>
        </section> */}
        <section className="content-section feature-section" id="projects">
          <div className="feature-heading reveal">
            <h2>Projects</h2>
          </div>
          <div className="record-grid">
            <RecordButton
              label="Sponsored projects"
              count={profileData.projects.length}
              description="PI, Co-PI, collaborator and advisee projects"
              onClick={() =>
                open("Sponsored research projects", profileData.projects)
              }
            />
            <RecordButton
              label="Professional activities"
              count={profileData.activities.length}
              description="Leadership, committees and memberships"
              onClick={() =>
                open("Professional activities", profileData.activities)
              }
            />
          </div>
        </section>
        <section className="content-section" id="awards">
          <div className="section-heading reveal">
            <h2>Fellowships and Awards</h2>
          </div>
          <div className="record-grid">
            <RecordButton
              label="Fellowships and Awards"
              count={
                profileData.awards.filter((item) => !item.startsWith("-"))
                  .length
              }
              description="Awards, fellowships and recognitions"
              onClick={() =>
                open(
                  "Fellowships and Awards",
                  profileData.awards.filter((item) => !item.startsWith("-")),
                )
              }
            />
          </div>
        </section>
      </main>
      <footer id="contact">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Prof. Santosh K. Sahu</h2>
          <p>
            Department of Mechanical Engineering
            <br />
            Indian Institute of Technology Indore
            <br />
            Khandwa Road, Simrol, Indore 453552, India
          </p>
        </div>
        <a href="mailto:sksahu@iiti.ac.in">sksahu@iiti.ac.in</a>
      </footer>
      {dialogData && (
        <DetailDialog {...dialogData} open onClose={() => setDialog(null)} />
      )}
    </>
  );
}
