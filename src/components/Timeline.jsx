import React from 'react';

function parseEducation(item) {
  const yearMatch = item.match(/,?\s*([0-9]{4})\s*$/);
  const year = yearMatch ? yearMatch[1] : '';
  let rest = yearMatch ? item.replace(yearMatch[0], '') : item;

  rest = rest.trim().replace(/^[,\s]+|[,\s]+$/g, '');

  const splitKeywords = [', Department of', ', Discipline of', ' from ', ', Indian Institute', ', IIT', ', University'];
  let degree = rest;
  let institution = '';

  for (const keyword of splitKeywords) {
    if (rest.includes(keyword)) {
      const parts = rest.split(keyword);
      degree = parts[0].trim();
      institution = (keyword.startsWith(',') ? keyword.replace(/^[,\s]+/, '') : '') + ' ' + parts.slice(1).join(keyword).trim();
      break;
    }
  }

  return {
    year,
    title: degree.replace(/^[,\s]+|[,\s]+$/g, ''),
    org: institution.trim().replace(/^[,\s]+|[,\s]+$/g, ''),
    raw: item
  };
}


function parseExperience(item) {
  const periodMatch = item.match(/\(([^)]+)\)\s*$/);
  const period = periodMatch ? periodMatch[1] : '';
  let rest = periodMatch ? item.replace(periodMatch[0], '') : item;

  rest = rest.trim().replace(/^[,\s]+|[,\s]+$/g, '');

  const parts = rest.split(',');
  const role = parts[0].trim();
  const org = parts.slice(1).join(',').trim();

  return {
    period,
    title: role,
    org: org || 'Academic Institution',
    raw: item
  };
}

export default function Timeline({ educationData, experienceData }) {
  const parsedEducation = educationData.map(parseEducation);
  const parsedExperience = experienceData.map(parseExperience);

  return (
    <div className="page-section">
      <div className="section-header">
        <h2 className="section-title">Education & Experience</h2>
      </div>

      <div className="grid-2col">
        <div className="panel-card">
          <h3 className="card-title" style={{ fontSize: '1.4rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--accent-primary)' }}>
            <svg style={{ width: 24, height: 24, fill: 'currentColor' }} viewBox="0 0 24 24"><path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z" /></svg>
            Professional Experience
          </h3>

          <div className="timeline-container">
            {parsedExperience.map((item, idx) => (
              <div className="timeline-item" key={idx}>
                <div className="timeline-node"></div>
                <div className="timeline-meta">
                  <span className="timeline-date">{item.period || 'Duration'}</span>
                </div>
                <div className="timeline-role">{item.title}</div>
                <div className="timeline-org">{item.org}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel-card">
          <h3 className="card-title" style={{ fontSize: '1.4rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--accent-secondary)' }}>
            <svg style={{ width: 24, height: 24, fill: 'currentColor' }} viewBox="0 0 24 24"><path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5.49 12L3 10.64v3.52L5.49 12zm3.13 1.71L12 15.4l3.38-1.69v2.24L12 17.6l-3.38-1.65v-2.24zm8.89-1.71l2.49-1.36v3.52L17.51 12z" /></svg>
            Academic Qualifications
          </h3>

          <div className="timeline-container">
            {parsedEducation.map((item, idx) => (
              <div className="timeline-item" key={idx}>
                <div className="timeline-node" style={{ borderColor: 'var(--accent-secondary)' }}></div>
                <div className="timeline-meta">
                  <span className="timeline-date" style={{ background: 'rgba(20, 184, 166, 0.1)', color: 'var(--accent-secondary)' }}>{item.year || 'Graduation'}</span>
                </div>
                <div className="timeline-role">{item.title}</div>
                <div className="timeline-org">{item.org}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
