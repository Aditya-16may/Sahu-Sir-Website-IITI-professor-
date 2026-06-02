import React from 'react';

const IconHome = () => (
  <svg className="nav-icon" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" /></svg>
);
const IconFlask = () => (
  <svg className="nav-icon" viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-9 15H6v-2h4v2zm0-4H6v-2h4v2zm0-4H6V8h4v2zm9 8h-7v-2h7v2zm0-4h-7v-2h7v2zm0-4h-7V8h7v2z" /></svg>
);
const IconTimeline = () => (
  <svg className="nav-icon" viewBox="0 0 24 24"><path d="M23 8c0 1.1-.9 2-2 2-.18 0-.35-.02-.51-.07l-3.56 3.55c.05.16.07.33.07.52 0 1.1-.9 2-2 2s-2-.9-2-2c0-.19.02-.36.07-.52l-2.55-2.55c-.16.05-.33.07-.52.07s-.36-.02-.52-.07L5.93 16.5c.05.16.07.33.07.5 0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2c.17 0 .34.02.5.07l3.57-3.57c-.05-.16-.07-.33-.07-.5 0-1.1.9-2 2-2s2 .9 2 2c0 .17-.02.34-.07.5l2.55 2.55c.16-.05.33-.07.52-.07s.36.02.52.07l3.56-3.56c-.05-.16-.07-.33-.07-.51 0-1.1.9-2 2-2s2 .9 2 2z" /></svg>
);
const IconBook = () => (
  <svg className="nav-icon" viewBox="0 0 24 24"><path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5.49 12L3 10.64v3.52L5.49 12zm3.13 1.71L12 15.4l3.38-1.69v2.24L12 17.6l-3.38-1.65v-2.24zm8.89-1.71l2.49-1.36v3.52l-2.49-2.16z" /></svg>
);
const IconUsers = () => (
  <svg className="nav-icon" viewBox="0 0 24 24"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" /></svg>
);
const IconDollar = () => (
  <svg className="nav-icon" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.9c-.72.73-1.17 1.35-1.17 2.85h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H7c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.04-.42 1.99-1.07 2.75z" /></svg>
);
const IconTrophy = () => (
  <svg className="nav-icon" viewBox="0 0 24 24"><path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v3c0 2.44 1.72 4.48 4 4.88v1.62c0 .9.6 1.6 1.4 1.9L6.5 21h11l-1.9-2.6c.8-.3 1.4-1 1.4-1.9v-1.62c2.28-.4 4-2.44 4-4.88V7c0-1.1-.9-2-2-2zM5 10V7h2v3H5zm14 0h-2V7h2v3z" /></svg>
);
const IconCourses = () => (
  <svg className="nav-icon" viewBox="0 0 24 24"><path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L4.35 19.4c-.39.39-.39 1.02 0 1.41.39.39 1.02.39 1.41 0l1.9-1.9C9.18 19.62 10.53 20 12 20c4.97 0 9-4.03 9-9s-4.03-9-9-9zm0 15c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z" /></svg>
);

const menuItems = [
  { id: 'intro', label: 'Home / Intro', icon: IconHome },
  { id: 'research', label: 'Research Areas', icon: IconFlask },
  { id: 'experience', label: 'Education & Exp.', icon: IconTimeline },
  { id: 'publications', label: 'Publications', icon: IconBook },
  { id: 'students', label: 'Research Group', icon: IconUsers },
  { id: 'funding', label: 'External Funding', icon: IconDollar },
  { id: 'courses', label: 'Courses & Openings', icon: IconCourses },
  { id: 'activities', label: 'Honors & Activities', icon: IconTrophy }
];

export default function Sidebar({ activeTab, setActiveTab, theme, toggleTheme, mobileOpen, setMobileOpen }) {

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    window.location.hash = tabId;
    if (mobileOpen) setMobileOpen(false);
  };

  return (
    <>
      <div
        className={`sidebar-overlay ${mobileOpen ? 'show' : ''}`}
        onClick={() => setMobileOpen(false)}
      />

      <aside className={`sidebar ${mobileOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-header">
          <div className="avatar-container">
            <img
              src="./dist/photo.jpg"
              alt="Dr. Santosh K. Sahu"
              className="avatar"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' fill='%2364748b'><circle cx='50' cy='35' r='20'/><path d='M50 60c-25 0-35 15-35 25h70c0-10-10-25-35-25z'/></svg>";
              }}
            />
          </div>
          <h1 className="professor-name">Dr. Santosh K. Sahu</h1>
          <div className="professor-title">Professor</div>
          <div className="professor-dept">Discipline of Mechanical Engineering</div>
          <div className="professor-dept" style={{ fontWeight: '500' }}>IIT Indore</div>
        </div>

        <nav style={{ flexGrow: 1 }}>
          <ul className="nav-menu">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <div
                    className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                    onClick={() => handleTabClick(item.id)}
                  >
                    <Icon />
                    <span>{item.label}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>


        <div className="sidebar-footer">
          <div className="contact-list">
            <a href="mailto:sksahu@iiti.ac.in" className="contact-link">
              <svg className="contact-icon" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" /></svg>
              <span>sksahu@iiti.ac.in</span>
            </a>
            <div className="contact-link">
              <svg className="contact-icon" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" /></svg>
              <span>IIT Indore, India</span>
            </div>
          </div>


          <div className="theme-switch-container">
            <span className="theme-label">{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
            <label className="switch">
              <input
                type="checkbox"
                checked={theme === 'light'}
                onChange={toggleTheme}
              />
              <span className="slider"></span>
            </label>
          </div>
        </div>
      </aside>
    </>
  );
}
