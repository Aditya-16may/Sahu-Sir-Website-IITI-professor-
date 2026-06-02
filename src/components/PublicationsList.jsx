import React, { useState, useMemo } from 'react';

function getPublicationYear(item) {
  const match = item.match(/\b((?:19|20)\d{2})\b/);
  return match ? match[1] : null;
}

export default function PublicationsList({ publicationsData, patentsData }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedYear, setSelectedYear] = useState('all');

  const allItems = useMemo(() => {
    const list = [];

    if (publicationsData['Book Chapters']) {
      publicationsData['Book Chapters'].forEach(item => {
        list.push({
          text: item,
          category: 'chapter',
          categoryLabel: 'Book Chapter',
          year: getPublicationYear(item)
        });
      });
    }

    if (publicationsData['International Journals']) {
      publicationsData['International Journals'].forEach(item => {
        list.push({
          text: item,
          category: 'journal',
          categoryLabel: 'Journal Article',
          year: getPublicationYear(item)
        });
      });
    }

    if (publicationsData['International Conferences']) {
      publicationsData['International Conferences'].forEach(item => {
        list.push({
          text: item,
          category: 'conference',
          categoryLabel: 'International Conf.',
          year: getPublicationYear(item)
        });
      });
    }

    if (publicationsData['National Conferences']) {
      publicationsData['National Conferences'].forEach(item => {
        list.push({
          text: item,
          category: 'conference',
          categoryLabel: 'National Conf.',
          year: getPublicationYear(item)
        });
      });
    }

    if (patentsData) {
      patentsData.forEach(item => {
        list.push({
          text: item,
          category: 'patent',
          categoryLabel: 'Patent',
          year: getPublicationYear(item)
        });
      });
    }

    return list;
  }, [publicationsData, patentsData]);

  const uniqueYears = useMemo(() => {
    const years = new Set();
    allItems.forEach(item => {
      if (item.year) years.add(item.year);
    });
    return Array.from(years).sort((a, b) => b - a);
  }, [allItems]);

  const filteredItems = useMemo(() => {
    return allItems.filter(item => {

      if (selectedCategory !== 'all') {
        if (selectedCategory === 'journal' && item.category !== 'journal') return false;
        if (selectedCategory === 'conference' && item.category !== 'conference') return false;
        if (selectedCategory === 'chapter' && item.category !== 'chapter') return false;
        if (selectedCategory === 'patent' && item.category !== 'patent') return false;
      }


      if (selectedYear !== 'all' && item.year !== selectedYear) return false;


      if (searchTerm.trim() !== '') {
        const query = searchTerm.toLowerCase();
        return item.text.toLowerCase().includes(query);
      }

      return true;
    });
  }, [allItems, selectedCategory, selectedYear, searchTerm]);

  const renderPublicationText = (text) => {
    const namesToBold = [
      'Sahu S. K.', 'Sahu S.K.', 'Sahu Santosh K.', 'Santosh K. Sahu', 'S. K. Sahu', 'S.K. Sahu'
    ];

    let htmlText = text;
    namesToBold.forEach(name => {
      const regex = new RegExp(`(${name.replace(/\./g, '\\.')})`, 'g');
      htmlText = htmlText.replace(regex, '<strong>$1</strong>');
    });

    return <span dangerouslySetInnerHTML={{ __html: htmlText }} />;
  };

  return (
    <div className="page-section">
      <div className="section-header">
        <h2 className="section-title">Research Publications</h2>
      </div>

      <div className="search-filter-bar">
        <div className="search-input-wrapper">
          <svg className="search-lens" viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" /></svg>
          <input
            type="text"
            className="search-input"
            placeholder="Search publications by title, co-author, journal, topic..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          className="search-input"
          style={{ width: 'auto', minWidth: '150px', cursor: 'pointer', paddingRight: '2rem' }}
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
        >
          <option value="all">All Years</option>
          {uniqueYears.map(year => (
            <option key={year} value={year}>{year}</option>
          ))}
        </select>
      </div>

      <div className="type-filter-group">
        <button
          className={`filter-btn ${selectedCategory === 'all' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('all')}
        >
          All ({allItems.length})
        </button>
        <button
          className={`filter-btn ${selectedCategory === 'journal' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('journal')}
        >
          Journal Papers ({allItems.filter(i => i.category === 'journal').length})
        </button>
        <button
          className={`filter-btn ${selectedCategory === 'conference' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('conference')}
        >
          Conference Proceedings ({allItems.filter(i => i.category === 'conference').length})
        </button>
        <button
          className={`filter-btn ${selectedCategory === 'chapter' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('chapter')}
        >
          Book Chapters ({allItems.filter(i => i.category === 'chapter').length})
        </button>
        <button
          className={`filter-btn ${selectedCategory === 'patent' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('patent')}
        >
          Patents ({allItems.filter(i => i.category === 'patent').length})
        </button>
      </div>

      <div className="panel-card" style={{ padding: '2rem' }}>
        {filteredItems.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.5rem' }}>
              Showing {filteredItems.length} publications matching current filters
            </div>

            {filteredItems.map((item, idx) => (
              <div
                className="info-card publication-card"
                key={idx}
                style={{ padding: '1.2rem 1.5rem', minHeight: 'auto' }}
              >
                <span className={`publication-badge badge-${item.category}`}>
                  {item.categoryLabel}
                </span>
                <div className="publication-content">
                  {renderPublicationText(item.text)}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-muted)' }}>
            <svg style={{ width: 48, height: 48, fill: 'currentColor', opacity: 0.3, marginBottom: '1rem' }} viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" /></svg>
            <p style={{ fontSize: '1.1rem', fontWeight: '500', marginBottom: '0.3rem' }}>No publications found</p>
            <p style={{ fontSize: '0.9rem' }}>Try adjusting your search criteria or checking another category filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}
