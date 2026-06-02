import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Timeline from './components/Timeline';
import PublicationsList from './components/PublicationsList';
import StudentsList from './components/StudentsList';
import { profileData } from '../profileData';

export default function App() {

  const [activeTab, setActiveTab] = useState(() => {
    const hash = window.location.hash.replace('#', '');
    const validTabs = ['intro', 'research', 'experience', 'publications', 'students', 'funding', 'courses', 'activities'];
    return validTabs.includes(hash) ? hash : 'intro';
  });

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme-preference');
    if (saved) return saved;
    const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    return systemPrefersLight ? 'light' : 'dark';
  });


  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      const validTabs = ['intro', 'research', 'experience', 'publications', 'students', 'funding', 'courses', 'activities'];
      if (validTabs.includes(hash)) {
        setActiveTab(hash);
      }
    };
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
              <h2 className="section-title">External Funding & Patents</h2>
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


            <div className="panel-card">
              <h3 className="card-title" style={{ fontSize: '1.4rem', marginBottom: '1.5rem', color: 'var(--accent-secondary)', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <svg style={{ width: 24, height: 24, fill: 'currentColor' }} viewBox="0 0 24 24"><path d="M12 2c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L4.35 19.4c-.39.39-.39 1.02 0 1.41.39.39 1.02.39 1.41 0l1.9-1.9C9.18 19.62 10.53 20 12 20c4.97 0 9-4.03 9-9s-4.03-9-9-9zm0 15c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z" /></svg>
                Intellectual Property / Patents
              </h3>

              <div className="grid-2col">
                {profileData.patents.map((patent, idx) => (
                  <div className="info-card" key={idx}>
                    <div className="student-degree-badge" style={{ borderColor: 'rgba(20, 184, 166, 0.3)', color: 'var(--accent-secondary)', background: 'rgba(20, 184, 166, 0.05)' }}>
                      PATENT GRANTED / FILED
                    </div>
                    <div style={{ fontSize: '0.95rem', color: 'var(--text-primary)', lineHeight: '1.5', fontWeight: '500' }}>
                      {patent}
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
              <h2 className="section-title">Honors, Invited Talks & Activities</h2>
            </div>

            <div className="panel-card" style={{ marginBottom: '2.5rem' }}>
              <h3 className="card-title" style={{ fontSize: '1.4rem', marginBottom: '1.5rem', color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <svg style={{ width: 24, height: 24, fill: 'currentColor' }} viewBox="0 0 24 24"><path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v3c0 2.44 1.72 4.48 4 4.88v1.62c0 .9.6 1.6 1.4 1.9L6.5 21h11l-1.9-2.6c.8-.3 1.4-1 1.4-1.9v-1.62c2.28-.4 4-2.44 4-4.88V7c0-1.1-.9-2-2-2zM5 10V7h2v3H5zm14 0h-2V7h2v3z" /></svg>
                Awards & Honors
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {profileData.awards.map((award, idx) => (
                  <div className="info-card" key={idx} style={{ padding: '1.2rem 1.5rem', minHeight: 'auto' }}>
                    <div style={{ fontSize: '0.98rem', color: 'var(--text-primary)', lineHeight: '1.6' }}>
                      {award}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel-card" style={{ marginBottom: '2.5rem' }}>
              <h3 className="card-title" style={{ fontSize: '1.4rem', marginBottom: '1.5rem', color: 'var(--accent-secondary)', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                Invited Research Articles & Talks
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {profileData.invited_articles.map((talk, idx) => (
                  <div className="info-card" key={idx} style={{ padding: '1.2rem 1.5rem', minHeight: 'auto' }}>
                    <div style={{ fontSize: '0.98rem', color: 'var(--text-primary)', lineHeight: '1.6' }}>
                      {talk}
                    </div>
                  </div>
                ))}
              </div>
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

  return (
    <div className="app-container">

      <header className="mobile-topbar">
        <span className="mobile-logo">Dr. S. K. Sahu Portal</span>
        <button
          className="hamburger-btn"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <svg className="hamburger-icon" viewBox="0 0 24 24">
            <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
          </svg>
        </button>
      </header>

      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        theme={theme}
        toggleTheme={toggleTheme}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <main className="content-wrapper">
        {renderTabContent()}
      </main>
    </div>
  );
}
