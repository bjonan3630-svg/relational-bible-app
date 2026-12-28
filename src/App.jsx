import React, { useState, useEffect } from 'react';

const QUICK_EXAMPLES = ['Ephesians 2:8', 'Romans 3:22', 'Proverbs 1:7', 'Genesis 2:2', 'Matthew 11:28', 'John 3:16'];
const DIRECTIONS = ['ALL', 'God-to-Us', 'Us-to-God', 'Mutual'];

export default function App() {
  const [searchInput, setSearchInput] = useState('Ephesians 2:8');
  const [activeRef, setActiveRef] = useState('Ephesians 2:8');
  const [data, setData] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [status, setStatus] = useState('Connecting...');
  const [errorDetail, setErrorDetail] = useState('');

  // Tab states
  const [activeTab, setActiveTab] = useState('verse');
  const [originalLangTab, setOriginalLangTab] = useState('greek');
  const [lexiconQuery, setLexiconQuery] = useState('');
  const [directionFilter, setDirectionFilter] = useState('ALL');

  useEffect(() => {
    let active = true;
    setStatus('Searching Scripture...');
    setErrorDetail('');
    fetch(`/api/lookup?ref=${encodeURIComponent(activeRef)}`)
      .then(async res => {
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || `HTTP ${res.status}`);
        return json;
      })
      .then(json => {
        if (active && json.verse) {
          setData(json);
          setOriginalLangTab(json.verse.testament === 'OT' ? 'hebrew' : 'greek');
          const firstRichToken = json.tokens.find(t => t.gloss_fanout?.length > 0) || json.tokens[0] || null;
          setSelectedItem(firstRichToken);
          setStatus(json.source || 'Live Neon PostgreSQL');
        }
      })
      .catch(err => {
        if (active) {
          setStatus('Lookup Notice');
          setErrorDetail(err.message);
        }
      });
    return () => { active = false; };
  }, [activeRef]);

  const handleSearchSubmit = e => {
    e.preventDefault();
    if (searchInput.trim()) setActiveRef(searchInput.trim());
  };

  const handleTextSelection = () => {
    if (!data?.englishTokens) return;
    const selection = window.getSelection()?.toString().trim().toLowerCase();
    if (!selection || selection.length < 2) return;
    const found = data.englishTokens.find(et =>
      et.linkedToken && (
        et.word.toLowerCase().includes(selection) ||
        selection.includes(et.word.replace(/[^a-zA-Z]/g, '').toLowerCase())
      )
    );
    if (found?.linkedToken) setSelectedItem(found.linkedToken);
  };

  const filteredVerseWords = (data?.tokens || []).filter(token => {
    const matchesDirection =
      directionFilter === 'ALL' ||
      (token.relational_direction || '').toLowerCase().includes(directionFilter.toLowerCase());
    const q = lexiconQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      (token.english_word || '').toLowerCase().includes(q) ||
      (token.original_word || '').toLowerCase().includes(q) ||
      (token.transliteration || '').toLowerCase().includes(q) ||
      (token.strongs_id || '').toLowerCase().includes(q) ||
      (token.core_meaning || '').toLowerCase().includes(q);
    return matchesDirection && matchesQuery;
  });

  return (
    <div style={{ maxWidth: 1240, margin: '0 auto', padding: '20px' }}>
      {/* Header */}
      <header style={{ borderBottom: '3px solid #B8860B', paddingBottom: 14, marginBottom: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <div style={{ fontSize: 12, letterSpacing: 1.5, color: '#7A2E2E', fontFamily: 'sans-serif', fontWeight: 'bold' }}>RELATIONAL BIBLE EXPLORER</div>
          <h1 style={{ margin: '4px 0 0 0', fontSize: 24 }}>Hebrew &bull; Greek &bull; English Semantic Highlighter</h1>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <button onClick={() => setActiveTab('verse')} style={{ padding: '8px 14px', cursor: 'pointer', background: activeTab === 'verse' ? '#1E2D3D' : '#FFF', color: activeTab === 'verse' ? '#FFF' : '#1E2D3D', border: '1px solid #1E2D3D', borderRadius: 4, fontWeight: 'bold' }}>
            Scripture Highlighter
          </button>
          <button onClick={() => setActiveTab('lexicon')} style={{ padding: '8px 14px', cursor: 'pointer', background: activeTab === 'lexicon' ? '#1E2D3D' : '#FFF', color: activeTab === 'lexicon' ? '#FFF' : '#1E2D3D', border: '1px solid #1E2D3D', borderRadius: 4, fontWeight: 'bold' }}>
            Lexicon &amp; Relational Graph
          </button>
          <span style={{ fontSize: 12, padding: '5px 10px', background: '#E3F1E8', color: '#1A5E32', borderRadius: 4, fontFamily: 'sans-serif', fontWeight: 'bold' }}>
            {status}
          </span>
        </div>
      </header>

      {/* General Scripture Search Bar */}
      <form onSubmit={handleSearchSubmit} style={{ background: '#FFF', border: '2px solid #B8860B', borderRadius: 8, padding: 12, marginBottom: 14, display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
        <input
          type="text"
          value={searchInput}
          onChange={e => setSearchInput(e.target.value)}
          placeholder="Search any Scripture (e.g., Ephesians 2:8, Romans 3:22, Proverbs 1:7, Genesis 2:2)..."
          style={{ flex: '1 1 320px', padding: '11px 14px', fontSize: 16, borderRadius: 6, border: '1px solid #C8BFA8', fontFamily: 'Georgia, serif' }}
        />
        <button type="submit" style={{ padding: '11px 22px', background: '#1E2D3D', color: '#FFF', border: 'none', borderRadius: 6, fontSize: 15, fontWeight: 'bold', cursor: 'pointer' }}>
          Search Scripture
        </button>
        <div style={{ width: '100%', display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center', fontSize: 12, fontFamily: 'sans-serif', color: '#5C584F' }}>
          <span>Quick examples:</span>
          {QUICK_EXAMPLES.map(ex => (
            <button
              key={ex}
              type="button"
              onClick={() => { setSearchInput(ex); setActiveRef(ex); }}
              style={{ padding: '3px 9px', borderRadius: 12, border: '1px solid #D6CEBE', background: activeRef.toLowerCase() === ex.toLowerCase() ? '#FDF5DF' : '#FAF8F2', cursor: 'pointer', fontSize: 12, color: '#1E2D3D' }}
            >
              {ex}
            </button>
          ))}
        </div>
      </form>

      {errorDetail && (
        <div style={{ background: '#FDECEC', border: '1px solid #E0A8A8', color: '#7A1C1C', padding: '10px 14px', borderRadius: 6, marginBottom: 14, fontFamily: 'sans-serif', fontSize: 13 }}>
          {errorDetail}
        </div>
      )}

      {/* Main Split Workspace */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: 18 }}>
        {/* TAB 1 LEFT PANE: Three-Layer Scripture Reader */}
        {activeTab === 'verse' && data?.verse && (
          <div style={{ background: '#FFF', border: '1px solid #D6CEBE', borderRadius: 6, padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <span style={{ fontSize: 14, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#8A6205', textTransform: 'uppercase' }}>
                {data.verse.book} {data.verse.chapter}:{data.verse.verse}
              </span>
              <span style={{ fontSize: 12, color: '#5C584F', fontFamily: 'sans-serif' }}>
                Click or highlight any English word below
              </span>
            </div>

            {/* Box 1: Actual English Translation with Interactive Highlighter */}
            <div style={{ marginBottom: 14, padding: 12, background: '#FAF8F2', borderRadius: 6, borderLeft: '4px solid #B8860B' }}>
              <div style={{ fontSize: 11, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#8A6205', textTransform: 'uppercase', marginBottom: 6 }}>
                1. English Translation (Interactive Highlighter)
              </div>
              <div onMouseUp={handleTextSelection} style={{ fontSize: 18, lineHeight: 1.75, display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                {(data.englishTokens || []).map(et => {
                  const isHighlighted = et.linkedToken && selectedItem?.id === et.linkedToken.id;
                  const hasRoot = Boolean(et.linkedToken);
                  return (
                    <span
                      key={et.eIdx}
                      onClick={() => et.linkedToken && setSelectedItem(et.linkedToken)}
                      style={{
                        padding: '2px 5px',
                        borderRadius: 4,
                        cursor: hasRoot ? 'pointer' : 'default',
                        background: isHighlighted ? '#F7D774' : hasRoot ? '#EFE7D1' : 'transparent',
                        borderBottom: hasRoot ? '2px solid #B8860B' : 'none',
                        fontWeight: isHighlighted ? 'bold' : 'normal',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      {et.word}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Box 2: Greek & Hebrew Toggle Tabs */}
            <div style={{ marginBottom: 14, padding: 12, background: '#FAF8F2', borderRadius: 6, borderLeft: '4px solid #1E2D3D' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, flexWrap: 'wrap', gap: 6 }}>
                <div style={{ fontSize: 11, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#1E2D3D', textTransform: 'uppercase' }}>
                  2. Biblical Language Text
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    type="button"
                    onClick={() => setOriginalLangTab('greek')}
                    style={{
                      padding: '4px 10px',
                      fontSize: 12,
                      fontFamily: 'sans-serif',
                      fontWeight: 'bold',
                      borderRadius: 4,
                      cursor: 'pointer',
                      border: '1px solid #1E2D3D',
                      background: originalLangTab === 'greek' ? '#1E2D3D' : '#FFF',
                      color: originalLangTab === 'greek' ? '#FFF' : '#1E2D3D'
                    }}
                  >
                    Greek ({data.verse.testament === 'OT' ? 'Septuagint LXX' : 'Koine NT'})
                  </button>
                  <button
                    type="button"
                    onClick={() => setOriginalLangTab('hebrew')}
                    style={{
                      padding: '4px 10px',
                      fontSize: 12,
                      fontFamily: 'sans-serif',
                      fontWeight: 'bold',
                      borderRadius: 4,
                      cursor: 'pointer',
                      border: '1px solid #1E2D3D',
                      background: originalLangTab === 'hebrew' ? '#1E2D3D' : '#FFF',
                      color: originalLangTab === 'hebrew' ? '#FFF' : '#1E2D3D'
                    }}
                  >
                    Hebrew ({data.verse.testament === 'OT' ? 'Original WLC' : 'Delitzsch NT'})
                  </button>
                </div>
              </div>
              <p
                dir={originalLangTab === 'hebrew' ? 'rtl' : 'ltr'}
                style={{ fontSize: originalLangTab === 'hebrew' ? 23 : 20, lineHeight: 1.7, margin: 0 }}
              >
                {originalLangTab === 'greek' ? data.verse.greek_text : data.verse.hebrew_text}
              </p>
            </div>

            {/* Box 3: Aligned Greek & Septuagint Bridge Tokens */}
            <div style={{ padding: 12, background: '#F4F8F8', borderRadius: 6, borderLeft: '4px solid #1F6E6E' }}>
              <div style={{ fontSize: 11, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#1F6E6E', textTransform: 'uppercase', marginBottom: 8 }}>
                3. Aligned Greek &amp; Septuagint Bridge Tokens
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {data.tokens.map(token => {
                  const isHighlighted = selectedItem?.id === token.id;
                  return (
                    <button
                      key={token.id}
                      onClick={() => setSelectedItem(token)}
                      style={{
                        padding: '8px 12px',
                        textAlign: 'left',
                        cursor: 'pointer',
                        borderRadius: 6,
                        border: isHighlighted ? '2px solid #B8860B' : '1px solid #C6D6D6',
                        background: isHighlighted ? '#FDF7E7' : '#FFF'
                      }}
                    >
                      <div style={{ fontWeight: 'bold', fontSize: 16, color: '#1E2D3D' }}>{token.original_word}</div>
                      <div style={{ fontSize: 12, color: '#8A6205', fontWeight: 'bold' }}>{token.english_word}</div>
                      <div style={{ fontSize: 11, color: '#4A5560' }}>
                        {token.transliteration} &bull; <strong>{token.strongs_id}</strong>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2 LEFT PANE: All Words in the Active Verse + Relational Filter */}
        {activeTab === 'lexicon' && data?.verse && (
          <div style={{ background: '#FFF', border: '1px solid #D6CEBE', borderRadius: 6, padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, flexWrap: 'wrap', gap: 6 }}>
              <div style={{ fontSize: 13, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#8A6205', textTransform: 'uppercase' }}>
                All Words in {data.verse.book} {data.verse.chapter}:{data.verse.verse} ({filteredVerseWords.length})
              </div>
              <span style={{ fontSize: 12, color: '#5C584F', fontFamily: 'sans-serif' }}>
                Select any word to inspect translations &rarr;
              </span>
            </div>

            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
              <input
                type="text"
                placeholder="Filter words in this verse..."
                value={lexiconQuery}
                onChange={e => setLexiconQuery(e.target.value)}
                style={{ flex: '1 1 160px', padding: '7px 10px', borderRadius: 4, border: '1px solid #B8B0A0', fontSize: 13 }}
              />
              {DIRECTIONS.map(dir => (
                <button
                  key={dir}
                  onClick={() => setDirectionFilter(dir)}
                  style={{
                    padding: '6px 9px',
                    cursor: 'pointer',
                    borderRadius: 4,
                    border: '1px solid #1E2D3D',
                    background: directionFilter === dir ? '#1E2D3D' : '#FAF8F2',
                    color: directionFilter === dir ? '#FFF' : '#1E2D3D',
                    fontSize: 11,
                    fontFamily: 'sans-serif'
                  }}
                >
                  {dir}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 540, overflowY: 'auto', paddingRight: 4 }}>
              {filteredVerseWords.map(token => {
                const isSelected = selectedItem?.id === token.id;
                return (
                  <button
                    key={token.id}
                    onClick={() => setSelectedItem(token)}
                    style={{
                      padding: '10px 12px',
                      textAlign: 'left',
                      cursor: 'pointer',
                      borderRadius: 6,
                      border: isSelected ? '2px solid #B8860B' : '1px solid #D6CEBE',
                      background: isSelected ? '#FDF7E7' : '#FAF8F2',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 10
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 12, color: '#7A2E2E', fontFamily: 'sans-serif', fontWeight: 'bold' }}>
                        #{token.position} &bull; English: &ldquo;{token.english_word}&rdquo;
                      </div>
                      <div style={{ fontSize: 17, fontWeight: 'bold', color: '#1E2D3D', marginTop: 2 }}>
                        {token.original_word} <small style={{ fontSize: 13, fontWeight: 'normal', color: '#5C584F' }}>({token.transliteration})</small>
                      </div>
                      <div style={{ fontSize: 12, color: '#3D4650', marginTop: 2 }}>{token.core_meaning}</div>
                    </div>
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <span style={{ display: 'inline-block', fontSize: 11, fontFamily: 'sans-serif', background: '#1E2D3D', color: '#FFF', padding: '2px 7px', borderRadius: 4 }}>
                        {token.strongs_id}
                      </span>
                      <div style={{ fontSize: 11, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#7A5404', marginTop: 4 }}>
                        {token.relational_direction}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* RIGHT PANE: Full Semantic Translation, Meaning, Grammar Lens & Relational Direction */}
        {selectedItem && (
          <div style={{ background: '#FFF', border: '1px solid #D6CEBE', borderTop: '4px solid #B8860B', borderRadius: 6, padding: 18 }}>
            <div style={{ fontSize: 11, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#8A6205', textTransform: 'uppercase', marginBottom: 4 }}>
              Word Translation &amp; Relational Breakdown
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 8 }}>
              <span style={{ fontSize: 26, fontWeight: 'bold' }}>
                {selectedItem.lemma} <small style={{ fontSize: 15, fontWeight: 'normal', color: '#5C584F' }}>({selectedItem.transliteration})</small>
              </span>
              <span style={{ background: '#1E2D3D', color: '#FFF', padding: '3px 8px', borderRadius: 4, fontSize: 12, fontFamily: 'sans-serif' }}>
                {selectedItem.language} &bull; {selectedItem.strongs_id}
              </span>
            </div>

            <div style={{ marginTop: 10, display: 'inline-block', background: '#FDF5DF', border: '1px solid #D9B65B', padding: '5px 12px', borderRadius: 4, fontSize: 13, fontWeight: 'bold', color: '#7A5404' }}>
              Relational Direction: {selectedItem.relational_direction}
            </div>

            <div style={{ marginTop: 14 }}>
              <div style={{ fontSize: 11, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#5C584F', textTransform: 'uppercase' }}>Core Meaning</div>
              <p style={{ fontSize: 16, fontWeight: 'bold', margin: '4px 0' }}>{selectedItem.core_meaning}</p>
              <p style={{ fontSize: 14, color: '#3D4650', margin: '0 0 12px 0', lineHeight: 1.5 }}>{selectedItem.extended_definition}</p>
            </div>

            {selectedItem.grammar_label && (
              <div style={{ background: '#F2ECE0', padding: 11, borderRadius: 4, marginBottom: 14, fontSize: 13 }}>
                <strong>Grammar Lens ({selectedItem.grammar_label}):</strong> {selectedItem.plain_grammar_note}
              </div>
            )}

            {selectedItem.bridge_lemma && (
              <div style={{ background: '#EEF5F5', borderLeft: '3px solid #1F6E6E', padding: 10, borderRadius: 4, marginBottom: 14, fontSize: 13 }}>
                <strong>Hebrew &harr; Greek Septuagint Bridge ({selectedItem.lxx_bridge_id}):</strong><br />
                {selectedItem.bridge_lemma} (<em>{selectedItem.bridge_transliteration}</em>) &mdash; {selectedItem.bridge_meaning}
              </div>
            )}

            <h4 style={{ fontSize: 12, fontFamily: 'sans-serif', textTransform: 'uppercase', margin: '0 0 8px 0', color: '#1E2D3D' }}>
              All Possible English Translations (Semantic Fan-Out):
            </h4>
            {selectedItem.gloss_fanout?.length > 0 ? (
              selectedItem.gloss_fanout.map((g, idx) => (
                <div key={idx} style={{ borderBottom: '1px solid #EFECE6', padding: '7px 0', fontSize: 13 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                    <span>&ldquo;{g.english_gloss}&rdquo;</span>
                    <span style={{ color: '#8A6205' }}>{g.occurrence_count}&times; in Scripture</span>
                  </div>
                  <div style={{ color: '#4A4842', fontSize: 12, marginTop: 2 }}>{g.usage_note}</div>
                </div>
              ))
            ) : (
              <div style={{ fontSize: 13, color: '#5C584F', background: '#FAF8F2', padding: 10, borderRadius: 4 }}>
                Select any lexically linked word in this verse to view its full multi-translation English fan-out.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
