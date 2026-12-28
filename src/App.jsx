import React, { useState, useEffect } from 'react';

const VERSE_LIST = [
  { id: 'ROM-3-22', label: 'Romans 3:22 (Greek)' },
  { id: 'PROV-1-7', label: 'Proverbs 1:7 (Hebrew)' },
  { id: 'GEN-2-2', label: 'Genesis 2:2 (Hebrew Rest)' },
  { id: 'MAT-11-28', label: 'Matthew 11:28 (Greek Rest)' }
];

const DIRECTIONS = ['ALL', 'God-to-Us', 'Us-to-God', 'Mutual'];

export default function App() {
  const [verseId, setVerseId] = useState('ROM-3-22');
  const [data, setData] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [status, setStatus] = useState('Connecting to Neon PostgreSQL...');
  const [searchQuery, setSearchQuery] = useState('');
  const [directionFilter, setDirectionFilter] = useState('ALL');
  const [searchResults, setSearchResults] = useState([]);
  const [activeTab, setActiveTab] = useState('verse');

  useEffect(() => {
    let active = true;
    setStatus('Loading verse...');
    fetch(`/api/verse/${verseId}`)
      .then(res => (res.ok ? res.json() : Promise.reject(new Error('API error'))))
      .then(json => {
        if (active && json.verse) {
          setData(json);
          setSelectedItem(json.tokens[0] || null);
          setStatus('Live Neon PostgreSQL');
        }
      })
      .catch(() => {
        if (active) setStatus('Offline / Check DATABASE_URL');
      });
    return () => { active = false; };
  }, [verseId]);

  useEffect(() => {
    if (activeTab !== 'lexicon') return;
    let active = true;
    const params = new URLSearchParams({
      q: searchQuery,
      direction: directionFilter
    });
    fetch(`/api/search?${params.toString()}`)
      .then(res => (res.ok ? res.json() : Promise.reject()))
      .then(json => {
        if (active && json.results) {
          setSearchResults(json.results);
          if (json.results.length > 0 && !selectedItem) {
            setSelectedItem(json.results[0]);
          }
        }
      })
      .catch(() => {});
    return () => { active = false; };
  }, [activeTab, searchQuery, directionFilter]);

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '20px' }}>
      <header style={{ borderBottom: '3px solid #B8860B', paddingBottom: 14, marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <div style={{ fontSize: 12, letterSpacing: 1.5, color: '#7A2E2E', fontFamily: 'sans-serif', fontWeight: 'bold' }}>RELATIONAL BIBLE EXPLORER</div>
          <h1 style={{ margin: '4px 0 0 0', fontSize: 24 }}>Hebrew • Greek • English Semantic Inspector</h1>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={() => setActiveTab('verse')}
            style={{ padding: '8px 14px', cursor: 'pointer', background: activeTab === 'verse' ? '#1E2D3D' : '#FFF', color: activeTab === 'verse' ? '#FFF' : '#1E2D3D', border: '1px solid #1E2D3D', borderRadius: 4, fontWeight: 'bold' }}
          >
            Verse Reader
          </button>
          <button
            onClick={() => setActiveTab('lexicon')}
            style={{ padding: '8px 14px', cursor: 'pointer', background: activeTab === 'lexicon' ? '#1E2D3D' : '#FFF', color: activeTab === 'lexicon' ? '#FFF' : '#1E2D3D', border: '1px solid #1E2D3D', borderRadius: 4, fontWeight: 'bold' }}
          >
            Lexicon &amp; Relational Graph
          </button>
          <span style={{ fontSize: 12, padding: '5px 10px', background: status.includes('Live') ? '#E3F1E8' : '#EFE8D8', color: status.includes('Live') ? '#1A5E32' : '#5C584F', borderRadius: 4, fontFamily: 'sans-serif', fontWeight: 'bold' }}>
            {status}
          </span>
        </div>
      </header>

      {activeTab === 'verse' && (
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 18 }}>
          {VERSE_LIST.map(v => (
            <button
              key={v.id}
              onClick={() => setVerseId(v.id)}
              style={{
                padding: '8px 14px',
                cursor: 'pointer',
                background: verseId === v.id ? '#B8860B' : '#FFF',
                color: verseId === v.id ? '#FFF' : '#1E2D3D',
                border: '1px solid #B8860B',
                borderRadius: 4,
                fontWeight: verseId === v.id ? 'bold' : 'normal'
              }}
            >
              {v.label}
            </button>
          ))}
        </div>
      )}

      {activeTab === 'lexicon' && (
        <div style={{ background: '#FFF', border: '1px solid #D6CEBE', borderRadius: 6, padding: 14, marginBottom: 18, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          <input
            type="text"
            placeholder="Search Strong's (G4102, H5117), English meaning, or Greek/Hebrew..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            style={{ flex: '1 1 280px', padding: '9px 12px', borderRadius: 4, border: '1px solid #B8B0A0', fontSize: 14 }}
          />
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {DIRECTIONS.map(dir => (
              <button
                key={dir}
                onClick={() => setDirectionFilter(dir)}
                style={{
                  padding: '7px 12px',
                  cursor: 'pointer',
                  borderRadius: 4,
                  border: '1px solid #1E2D3D',
                  background: directionFilter === dir ? '#1E2D3D' : '#FAF8F2',
                  color: directionFilter === dir ? '#FFF' : '#1E2D3D',
                  fontSize: 13
                }}
              >
                {dir}
              </button>
            ))}
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 18 }}>
        {/* Left Pane: Verse Text or Lexicon Results */}
        {activeTab === 'verse' && data?.verse && (
          <div style={{ background: '#FFF', border: '1px solid #D6CEBE', borderRadius: 6, padding: 18 }}>
            <div style={{ fontSize: 12, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#8A6205', textTransform: 'uppercase' }}>
              {data.verse.book} {data.verse.chapter}:{data.verse.verse}
            </div>
            <p style={{ fontSize: 18, lineHeight: 1.5, margin: '10px 0' }}>{data.verse.english_text}</p>
            <p style={{ fontSize: 21, lineHeight: 1.65, background: '#FAF8F2', padding: 12, borderRadius: 4, borderLeft: '4px solid #1E2D3D' }}>
              {data.verse.original_text}
            </p>

            <h3 style={{ fontSize: 13, fontFamily: 'sans-serif', textTransform: 'uppercase', marginTop: 18, color: '#1E2D3D' }}>
              Tap Any Word to Inspect Semantic Range:
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 10 }}>
              {data.tokens.map(token => {
                const isSelected = selectedItem?.id === token.id;
                return (
                  <button
                    key={token.id}
                    onClick={() => setSelectedItem(token)}
                    style={{
                      padding: '10px 14px',
                      textAlign: 'left',
                      cursor: 'pointer',
                      borderRadius: 6,
                      border: isSelected ? '2px solid #B8860B' : '1px solid #D6CEBE',
                      background: isSelected ? '#FDF7E7' : '#FAF8F2'
                    }}
                  >
                    <div style={{ fontWeight: 'bold', fontSize: 16, color: '#1E2D3D' }}>{token.original_word}</div>
                    <div style={{ fontSize: 13, color: '#5C584F' }}>{token.english_word} ({token.strongs_id})</div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'lexicon' && (
          <div style={{ background: '#FFF', border: '1px solid #D6CEBE', borderRadius: 6, padding: 18 }}>
            <h3 style={{ margin: '0 0 12px 0', fontSize: 15, fontFamily: 'sans-serif', textTransform: 'uppercase' }}>
              Matching Roots ({searchResults.length})
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {searchResults.map(root => {
                const isSelected = selectedItem?.strongs_id === root.strongs_id;
                return (
                  <button
                    key={root.strongs_id}
                    onClick={() => setSelectedItem(root)}
                    style={{
                      padding: '12px',
                      textAlign: 'left',
                      cursor: 'pointer',
                      borderRadius: 6,
                      border: isSelected ? '2px solid #B8860B' : '1px solid #D6CEBE',
                      background: isSelected ? '#FDF7E7' : '#FAF8F2'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong style={{ fontSize: 17 }}>{root.lemma} ({root.transliteration})</strong>
                      <span style={{ fontSize: 12, fontFamily: 'sans-serif', background: '#1E2D3D', color: '#FFF', padding: '2px 7px', borderRadius: 4 }}>
                        {root.strongs_id} • {root.relational_direction}
                      </span>
                    </div>
                    <div style={{ fontSize: 13, color: '#3D4650', marginTop: 4 }}>{root.core_meaning}</div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Right Pane: Semantic Fan-Out & Relational Inspector */}
        {selectedItem && (
          <div style={{ background: '#FFF', border: '1px solid #D6CEBE', borderTop: '4px solid #B8860B', borderRadius: 6, padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontSize: 26, fontWeight: 'bold' }}>
                {selectedItem.lemma} <small style={{ fontSize: 15, fontWeight: 'normal', color: '#5C584F' }}>({selectedItem.transliteration})</small>
              </span>
              <span style={{ background: '#1E2D3D', color: '#FFF', padding: '3px 8px', borderRadius: 4, fontSize: 12, fontFamily: 'sans-serif' }}>
                {selectedItem.language} • {selectedItem.strongs_id}
              </span>
            </div>

            <div style={{ marginTop: 8, display: 'inline-block', background: '#FDF5DF', border: '1px solid #D9B65B', padding: '4px 10px', borderRadius: 4, fontSize: 13, fontWeight: 'bold', color: '#7A5404' }}>
              Relational Direction: {selectedItem.relational_direction}
            </div>

            <p style={{ fontSize: 15, fontWeight: 'bold', margin: '12px 0 4px 0' }}>{selectedItem.core_meaning}</p>
            <p style={{ fontSize: 14, color: '#3D4650', margin: '0 0 12px 0', lineHeight: 1.45 }}>{selectedItem.extended_definition}</p>

            {selectedItem.grammar_label && (
              <div style={{ background: '#F2ECE0', padding: 10, borderRadius: 4, marginBottom: 14, fontSize: 13 }}>
                <strong>Grammar Lens ({selectedItem.grammar_label}):</strong> {selectedItem.plain_grammar_note}
              </div>
            )}

            {selectedItem.bridge_lemma && (
              <div style={{ background: '#EEF5F5', borderLeft: '3px solid #1F6E6E', padding: 10, borderRadius: 4, marginBottom: 14, fontSize: 13 }}>
                <strong>Hebrew ↔ Greek Septuagint Bridge ({selectedItem.lxx_bridge_id}):</strong><br />
                {selectedItem.bridge_lemma} (<em>{selectedItem.bridge_transliteration}</em>) &mdash; {selectedItem.bridge_meaning}
              </div>
            )}

            <h4 style={{ fontSize: 13, fontFamily: 'sans-serif', textTransform: 'uppercase', margin: '0 0 8px 0', color: '#1E2D3D' }}>
              English Translation Fan-Out:
            </h4>
            {selectedItem.gloss_fanout?.length > 0 ? (
              selectedItem.gloss_fanout.map((g, idx) => (
                <div key={idx} style={{ borderBottom: '1px solid #EFECE6', padding: '6px 0', fontSize: 13 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                    <span>&ldquo;{g.english_gloss}&rdquo;</span>
                    <span style={{ color: '#8A6205' }}>{g.occurrence_count}&times;</span>
                  </div>
                  <div style={{ color: '#4A4842', fontSize: 12 }}>{g.usage_note}</div>
                </div>
              ))
            ) : (
              <div style={{ fontSize: 13, color: '#5C584F' }}>No additional gloss entries recorded yet.</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
