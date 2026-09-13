import { useEffect, useMemo, useState } from "react";
import { profileData } from "../profileData";

const publicationGroups = [
  ["International Journals", "Journal articles"],
  ["International Conferences", "International conferences"],
  ["National Conferences", "National conferences"],
  ["Book Chapters", "Book chapters"],
];
const studentGroups = [
  ["PhD - Ongoing", "Ph.D. scholars", "Ongoing"],
  ["PhD (submitted/completed)", "Ph.D. alumni", "Completed"],
  ["MS - Ongoing", "M.Tech / MS scholars", "Ongoing"],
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
  }, [open, onClose]);
  if (!open) return null;
  const visible = items.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase()),
  );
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
  const publicationTotal = publicationGroups.reduce(
    (sum, [key]) => sum + (profileData.publications[key]?.length || 0),
    0,
  );
  const studentsTotal = studentGroups.reduce(
    (sum, [key]) => sum + (profileData.students[key]?.length || 0),
    0,
  );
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
          <button onClick={() => scrollTo("research")}>Research</button>
          <button onClick={() => scrollTo("publications")}>Publications</button>
          <button onClick={() => scrollTo("students")}>Students</button>
          <button onClick={() => scrollTo("contact")}>Contact</button>
        </nav>
      </header>
      <main id="top">
        <section className="hero">
          <div className="hero-image" aria-hidden="true" />
          <div className="hero-shade" />
          <div className="hero-content">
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
              <a href="mailto:sksahu@iiti.ac.in">Contact Professor Sahu</a>
              <button onClick={() => scrollTo("research")}>
                Explore research
              </button>
            </div>
          </div>
        </section>
        <section className="profile-band">
          <img
            src="/photo.jpg"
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
        </section>
        <section className="content-section intro-grid" id="research">
          <div className="reveal">
            <p className="eyebrow">About</p>
            <h2>Research shaped by heat, flow and energy.</h2>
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
        </section>
        <section className="content-section research-section">
          <div className="section-heading reveal">
            <div>
              <p className="eyebrow">Research</p>
              <h2>Areas of inquiry</h2>
            </div>
            <p>
              Experimental and numerical thermal-hydraulics research addressing
              demanding cooling and energy challenges.
            </p>
          </div>
          <div className="research-grid">
            {profileData.research_interests.map((area, index) => (
              <article className="research-card reveal" key={area}>
                <span>0{index + 1}</span>
                <h3>{area}</h3>
              </article>
            ))}
          </div>
        </section>
        <section className="content-section compact-section">
          <div className="section-heading reveal">
            <div>
              <p className="eyebrow">Academic journey</p>
              <h2>Experience & education</h2>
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
              <h3>Qualifications</h3>
              {profileData.education.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </article>
          </div>
        </section>
        <section className="content-section feature-section" id="publications">
          <div className="feature-heading reveal">
            <p className="eyebrow">Scholarly work</p>
            <h2>Publications & innovation</h2>
            <p>
              {publicationTotal} listed publications, alongside technology
              translation and intellectual-property activity.
            </p>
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
              description="Granted, filed and transferred work"
              onClick={() => open("Patents", profileData.patents)}
            />
          </div>
        </section>
        <section className="content-section" id="students">
          <div className="section-heading reveal">
            <div>
              <p className="eyebrow">Mentorship</p>
              <h2>Research group</h2>
            </div>
            <p>
              {studentsTotal} researchers and project students listed across
              doctoral, postgraduate, undergraduate and postdoctoral work.
            </p>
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
        <section className="content-section compact-section">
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
        </section>
        <section className="content-section feature-section">
          <div className="feature-heading reveal">
            <p className="eyebrow">Recognition & engagement</p>
            <h2>Projects, honors & service</h2>
            <p>
              A concise overview of funded work and academic contributions.
              Select a record for its complete listing.
            </p>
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
              label="Honors & awards"
              count={
                profileData.awards.filter((item) => !item.startsWith("-"))
                  .length
              }
              description="Awards, fellowships and recognitions"
              onClick={() =>
                open(
                  "Honors & awards",
                  profileData.awards.filter((item) => !item.startsWith("-")),
                )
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
            <RecordButton
              label="Invited contributions"
              count={profileData.invited_articles.length}
              description="Invited articles and research engagement"
              onClick={() =>
                open("Invited contributions", profileData.invited_articles)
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
