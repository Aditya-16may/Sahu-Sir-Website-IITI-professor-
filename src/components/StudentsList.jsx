import React, { useState, useMemo } from 'react';

function parseStudent(item, category, isOngoing) {
  let name = item;
  let year = '';
  let thesis = '';
  let placement = '';

  if (isOngoing) {
    return { name: item, year: 'Ongoing', thesis: '', placement: '', isOngoing: true, category };
  }

  const yearMatch = item.match(/\b(20\d{2})\b/);
  if (yearMatch) {
    year = yearMatch[1];
  }

  const thesisMatch = item.match(/\(?Thesis Title:\s*([^)]+)\)?/i);
  if (thesisMatch) {
    thesis = thesisMatch[1].trim();
  }

  const placementMatch = item.match(/(?:Current Position|Current position|Current Placement):\s*([^.]+)/i);
  if (placementMatch) {
    placement = placementMatch[1].trim();
  }

  let namePart = item;
  if (yearMatch) {
    namePart = item.split(yearMatch[0])[0];
  } else if (item.includes(',')) {
    namePart = item.split(',')[0];
  }
  name = namePart.replace(/^[,\s]+|[,\s]+$/g, '').trim();

  if (name.length > 50) {
    name = item.split(',')[0] || item;
  }

  return {
    name: name || 'Researcher',
    year: year || 'Completed',
    thesis: thesis,
    placement: placement,
    isOngoing: false,
    category,
    raw: item
  };
}

export default function StudentsList({ studentsData }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeStatus, setActiveStatus] = useState('all');

  const allStudents = useMemo(() => {
    const list = [];

    if (studentsData['PhD - Ongoing']) {
      studentsData['PhD - Ongoing'].forEach(item => {
        list.push(parseStudent(item, 'phd', true));
      });
    }

    if (studentsData['PhD (submitted/completed)']) {
      studentsData['PhD (submitted/completed)'].forEach(item => {
        list.push(parseStudent(item, 'phd', false));
      });
    }

    if (studentsData['MS - Ongoing']) {
      studentsData['MS - Ongoing'].forEach(item => {
        list.push(parseStudent(item, 'ms', true));
      });
    }

    if (studentsData['MS-Research/MTech(Completed)']) {
      studentsData['MS-Research/MTech(Completed)'].forEach(item => {
        list.push(parseStudent(item, 'ms', false));
      });
    }

    if (studentsData['Post Doctoral (completed)']) {
      studentsData['Post Doctoral (completed)'].forEach(item => {
        list.push(parseStudent(item, 'postdoc', false));
      });
    }

    if (studentsData['Past students']) {
      studentsData['Past students'].forEach(item => {
        list.push(parseStudent(item, 'past', false));
      });
    }

    if (studentsData['BTech Projects (2026)']) {
      studentsData['BTech Projects (2026)'].forEach(item => {
        list.push(parseStudent(item, 'btech', false));
      });
    }

    if (studentsData['BTech Projects (Completed)']) {
      studentsData['BTech Projects (Completed)'].forEach(item => {
        list.push(parseStudent(item, 'btech', false));
      });
    }

    return list;
  }, [studentsData]);

  // Filter students based on active tabs
  const filteredStudents = useMemo(() => {
    return allStudents.filter(item => {
      // Category Filter
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;

      // Status Filter
      if (activeStatus !== 'all') {
        if (activeStatus === 'ongoing' && !item.isOngoing) return false;
        if (activeStatus === 'completed' && item.isOngoing) return false;
      }

      return true;
    });
  }, [allStudents, activeCategory, activeStatus]);

  return (
    <div className="page-section">
      <div className="section-header">
        <h2 className="section-title">Research</h2>
      </div>

      <div className="type-filter-group" style={{ marginBottom: '1.2rem' }}>
        <button
          className={`filter-btn ${activeCategory === 'all' ? 'active' : ''}`}
          onClick={() => setActiveCategory('all')}
        >
          All Members ({allStudents.length})
        </button>
        <button
          className={`filter-btn ${activeCategory === 'phd' ? 'active' : ''}`}
          onClick={() => setActiveCategory('phd')}
        >
          PhD Scholars ({allStudents.filter(s => s.category === 'phd').length})
        </button>
        <button
          className={`filter-btn ${activeCategory === 'ms' ? 'active' : ''}`}
          onClick={() => setActiveCategory('ms')}
        >
          MS / M.Tech Scholars ({allStudents.filter(s => s.category === 'ms').length})
        </button>
        <button
          className={`filter-btn ${activeCategory === 'postdoc' ? 'active' : ''}`}
          onClick={() => setActiveCategory('postdoc')}
        >
          Post-Docs ({allStudents.filter(s => s.category === 'postdoc').length})
        </button>
        <button
          className={`filter-btn ${activeCategory === 'btech' ? 'active' : ''}`}
          onClick={() => setActiveCategory('btech')}
        >
          B.Tech Projects ({allStudents.filter(s => s.category === 'btech').length})
        </button>
      </div>

      <div className="students-tabs" style={{ marginBottom: '2rem' }}>
        <button
          className={`filter-btn ${activeStatus === 'all' ? 'active' : ''}`}
          style={{ padding: '0.4rem 1rem', fontSize: '0.8rem', borderRadius: '4px' }}
          onClick={() => setActiveStatus('all')}
        >
          All Status
        </button>
        <button
          className={`filter-btn ${activeStatus === 'ongoing' ? 'active' : ''}`}
          style={{ padding: '0.4rem 1rem', fontSize: '0.8rem', borderRadius: '4px' }}
          onClick={() => setActiveStatus('ongoing')}
        >
          Active / Ongoing ({allStudents.filter(s => s.isOngoing).length})
        </button>
        <button
          className={`filter-btn ${activeStatus === 'completed' ? 'active' : ''}`}
          style={{ padding: '0.4rem 1rem', fontSize: '0.8rem', borderRadius: '4px' }}
          onClick={() => setActiveStatus('completed')}
        >
          Alumni / Graduated ({allStudents.filter(s => !s.isOngoing).length})
        </button>
      </div>

      <div className="grid-2col">
        {filteredStudents.length > 0 ? (
          filteredStudents.map((student, idx) => (
            <div
              className={`info-card student-card ${student.isOngoing ? 'ongoing' : 'completed'}`}
              key={idx}
            >
              <span className="student-degree-badge">
                {student.category.toUpperCase()} • {student.year}
              </span>

              <h3 className="student-name">{student.name}</h3>

              {student.thesis && (
                <div className="student-thesis">
                  <strong>Thesis:</strong> "{student.thesis}"
                </div>
              )}

              {!student.thesis && student.raw && student.raw.length > student.name.length + 15 && (
                <div className="student-thesis" style={{ fontSize: '0.88rem' }}>
                  {student.raw.replace(student.name, '').replace(/^[,\s]+/, '')}
                </div>
              )}

              {student.placement && (
                <div className="student-position">
                  Current Placement: <strong>{student.placement}</strong>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="panel-card" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem 0', color: 'var(--text-muted)' }}>
            <svg style={{ width: 48, height: 48, fill: 'currentColor', opacity: 0.3, marginBottom: '1rem' }} viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" /></svg>
            <p style={{ fontSize: '1.1rem', fontWeight: '500', marginBottom: '0.3rem' }}>No research members found</p>
            <p style={{ fontSize: '0.9rem' }}>Try adjusting your ongoing/completed toggles or checking another tab.</p>
          </div>
        )}
      </div>
    </div>
  );
}
