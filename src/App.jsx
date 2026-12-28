import React, { useState, useEffect } from 'react';

const BOOKS = [
  { code: 'GEN', name: 'Genesis', chapters: 50 },
  { code: 'EXO', name: 'Exodus', chapters: 40 },
  { code: 'LEV', name: 'Leviticus', chapters: 27 },
  { code: 'NUM', name: 'Numbers', chapters: 36 },
  { code: 'DEU', name: 'Deuteronomy', chapters: 34 },
  { code: 'JOS', name: 'Joshua', chapters: 24 },
  { code: 'JDG', name: 'Judges', chapters: 21 },
  { code: 'RUT', name: 'Ruth', chapters: 4 },
  { code: '1SA', name: '1 Samuel', chapters: 31 },
  { code: '2SA', name: '2 Samuel', chapters: 24 },
  { code: '1KI', name: '1 Kings', chapters: 22 },
  { code: '2KI', name: '2 Kings', chapters: 25 },
  { code: 'JOB', name: 'Job', chapters: 42 },
  { code: 'PSA', name: 'Psalms', chapters: 150 },
  { code: 'PROV', name: 'Proverbs', chapters: 31 },
  { code: 'ECC', name: 'Ecclesiastes', chapters: 12 },
  { code: 'ISA', name: 'Isaiah', chapters: 66 },
  { code: 'JER', name: 'Jeremiah', chapters: 52 },
  { code: 'MAT', name: 'Matthew', chapters: 28 },
  { code: 'MRK', name: 'Mark', chapters: 16 },
  { code: 'LUK', name: 'Luke', chapters: 24 },
  { code: 'JHN', name: 'John', chapters: 21 },
  { code: 'ACT', name: 'Acts', chapters: 28 },
  { code: 'ROM', name: 'Romans', chapters: 16 },
  { code: '1CO', name: '1 Corinthians', chapters: 16 },
  { code: '2CO', name: '2 Corinthians', chapters: 13 },
  { code: 'GAL', name: 'Galatians', chapters: 6 },
  { code: 'EPH', name: 'Ephesians', chapters: 6 },
  { code: 'PHP', name: 'Philippians', chapters: 4 },
  { code: 'COL', name: 'Colossians', chapters: 4 },
  { code: '1TH', name: '1 Thessalonians', chapters: 5 },
  { code: '2TH', name: '2 Thessalonians', chapters: 3 },
  { code: '1TI', name: '1 Timothy', chapters: 6 },
  { code: '2TI', name: '2 Timothy', chapters: 4 },
  { code: 'TIT', name: 'Titus', chapters: 3 },
  { code: 'HEB', name: 'Hebrews', chapters: 13 },
  { code: 'JAS', name: 'James', chapters: 5 },
  { code: '1PE', name: '1 Peter', chapters: 5 },
  { code: '1JN', name: '1 John', chapters: 5 },
  { code: 'REV', name: 'Revelation', chapters: 22 }
];

const GREEK_ALPHABET = ['α', 'β', 'γ', 'δ', 'ε', 'ζ', 'η', 'θ', 'ι', 'κ', 'λ', 'μ', 'ν', 'ξ', 'ο', 'π', 'ρ', 'σ', 'τ', 'υ', 'φ', 'χ', 'ψ', 'ω'];
const HEBREW_ALPHABET = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט', 'י', 'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ', 'ק', 'ר', 'ש', 'ת'];
const ITEMS_PER_PAGE = 30;

// Builds smart page list like [1, 2, 3, 4, '...', 33] matching your reference screenshot
function buildPageNumbers(current, total) {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  if (current <= 4) {
    return [1, 2, 3, 4, 5, '...', total];
  }
  if (current >= total - 3) {
    return [1, '...', total - 4, total - 3, total - 2, total - 1, total];
  }
  return [1, '...', current - 1, current, current + 1, '...', total];
}

export default function App() {
  const [view, setView] = useState('reader'); // 'reader' | 'lexicon'

  // Three-Column Reader State
  const [bookCode, setBookCode] = useState('EPH');
  const [chapter, setChapter] = useState(2);
  const [verse, setVerse] = useState(8);
  const [parallelData, setParallelData] = useState(null);
  const [selectedWord, setSelectedWord] = useState(null);
  const [loadingVerse, setLoadingVerse] = useState(false);

  // Alphabetical Lexicon State
  const [lexLang, setLexLang] = useState('Greek');
  const [selectedLetter, setSelectedLetter] = useState('α');
  const [lexSearch, setLexSearch] = useState('');
  const [lexEntries, setLexEntries] = useState([]);
  const [totalEntries, setTotalEntries] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [loadingLex, setLoadingLex] = useState(false);

  // Bulk Importer State
  const [bulkStatus, setBulkStatus] = useState('');
  const [isImporting, setIsImporting] = useState(false);

  useEffect(() => {
    let active = true;
    setLoadingVerse(true);
    fetch(`/api/parallel?book=${bookCode}&chapter=${chapter}&verse=${verse}`)
      .then(res => res.json())
      .then(json => {
        if (active && json.verse) {
          setParallelData(json);
          const firstRich =
            json.greekTokens?.find(t => t.gloss_fanout?.length > 0) ||
            json.hebrewTokens?.find(t => t.gloss_fanout?.length > 0) ||
            json.greekTokens?.[0] ||
            null;
          setSelectedWord(firstRich);
        }
      })
      .finally(() => {
        if (active) setLoadingVerse(false);
      });
    return () => {
      active = false;
    };
  }, [bookCode, chapter, verse]);

  // Reset to Page 1 whenever language, letter, or search query changes
  useEffect(() => {
    setCurrentPage(1);
  }, [lexLang, selectedLetter, lexSearch]);

  // Fetch paginated Strong's entries from Cloudflare Worker
  useEffect(() => {
    if (view !== 'lexicon') return;
    let active = true;
    setLoadingLex(true);
    const params = new URLSearchParams({
      lang: lexLang,
      letter: lexSearch ? '' : selectedLetter,
      q: lexSearch,
      page: String(currentPage),
      pageSize: String(ITEMS_PER_PAGE)
    });
    fetch(`/api/lexicon?${params.toString()}`)
      .then(res => res.json())
      .then(json => {
        if (active && json.entries) {
          setLexEntries(json.entries);
          setTotalEntries(json.totalEntries ?? json.entries.length);
          setTotalPages(json.totalPages ?? 1);
        }
      })
      .finally(() => {
        if (active) setLoadingLex(false);
      });
    return () => {
      active = false;
    };
  }, [view, lexLang, selectedLetter, lexSearch, currentPage]);

  const runBulkImport = async () => {
    if (isImporting) return;
    setIsImporting(true);
    try {
      for (const lang of ['Greek', 'Hebrew']) {
        let offset = 0;
        let done = false;
        while (!done) {
          setBulkStatus(`Importing ${lang} Strong's entries (${offset} loaded)...`);
          const res = await fetch(`/api/bulk-seed?lang=${lang}&offset=${offset}&limit=500`, {
            method: 'POST'
          });
          const json = await res.json();
          if (!res.ok) throw new Error(json.error || 'Import failed');
          offset = json.nextOffset;
          done = json.done;
          setBulkStatus(`Importing ${lang}: ${offset} / ${json.totalAvailable} entries...`);
        }
      }
      setBulkStatus('Complete! All 14,298 Strong’s Greek & Hebrew entries loaded into Neon.');
      setCurrentPage(1);
      setSelectedLetter(lexLang === 'Greek' ? 'α' : 'א');
    } catch (err) {
      setBulkStatus(`Import Error: ${err.message}`);
    } finally {
      setIsImporting(false);
    }
  };

  const openCardInRadialWeb = entry => {
    setSelectedWord({
      ...entry,
      word: entry.lemma,
      cleanWord: entry.lemma
    });
    setView('reader');
  };

  const handlePageChange = newPage => {
    const target = Math.max(1, Math.min(totalPages, newPage));
    setCurrentPage(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentBookObj = BOOKS.find(b => b.code === bookCode) || BOOKS[0];
  const glossSpokes =
    selectedWord?.gloss_fanout?.length > 0
      ? selectedWord.gloss_fanout
      : (selectedWord?.core_meaning || '')
          .split(/[,;]/)
          .map(s => s.trim())
          .filter(Boolean)
          .map(g => ({
            english_gloss: g,
            occurrence_count: 1,
            usage_note: selectedWord?.extended_definition?.slice(0, 75) || ''
          }));

  const halfSpokes = Math.ceil(glossSpokes.length / 2);
  const leftSpokes = glossSpokes.slice(0, halfSpokes);
  const rightSpokes = glossSpokes.slice(halfSpokes);
  const pageButtons = buildPageNumbers(currentPage, totalPages);

  const renderPaginationBar = () => (
    <div style={{ marginBottom: 14, fontFamily: 'sans-serif' }}>
      <div style={{ fontSize: 14, color: '#3D4650', marginBottom: 8 }}>
        {loadingLex ? (
          'Loading Strong’s entries...'
        ) : (
          <>
            <strong>{totalEntries.toLocaleString()}</strong> entries &bull; Page{' '}
            <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
          </>
        )}
      </div>

      {totalPages > 1 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          <button
            disabled={currentPage === 1}
            onClick={() => handlePageChange(currentPage - 1)}
            style={{
              padding: '6px 11px',
              borderRadius: 4,
              border: '1px solid #D8CFC0',
              background: '#FFF',
              color: currentPage === 1 ? '#B0A898' : '#1E2D3D',
              cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
              fontSize: 13
            }}
          >
            &larr; Prev
          </button>

          {pageButtons.map((item, idx) =>
            item === '...' ? (
              <span key={`ellipsis-${idx}`} style={{ padding: '0 6px', color: '#8C8577', fontWeight: 'bold' }}>
                ...
              </span>
            ) : (
              <button
                key={item}
                onClick={() => handlePageChange(item)}
                style={{
                  minWidth: 34,
                  height: 34,
                  borderRadius: 4,
                  border: '1px solid #C8BFA8',
                  background: currentPage === item ? '#63686E' : '#EAE6DF',
                  color: currentPage === item ? '#FFF' : '#1E2D3D',
                  fontWeight: 'bold',
                  fontSize: 14,
                  cursor: 'pointer'
                }}
              >
                {item}
              </button>
            )
          )}

          <button
            disabled={currentPage === totalPages}
            onClick={() => handlePageChange(currentPage + 1)}
            style={{
              padding: '6px 11px',
              borderRadius: 4,
              border: '1px solid #D8CFC0',
              background: '#FFF',
              color: currentPage === totalPages ? '#B0A898' : '#1E2D3D',
              cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
              fontSize: 13
            }}
          >
            Next &rarr;
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '18px 20px', background: '#FAF8F2', minHeight: '100vh', color: '#1E2D3D', fontFamily: 'Georgia, serif' }}>
      {/* Top Navigation Bar */}
      <header style={{ borderBottom: '2px solid #C5A059', paddingBottom: 12, marginBottom: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <div style={{ fontSize: 11, letterSpacing: 1.8, color: '#7A2E2E', fontFamily: 'sans-serif', fontWeight: 'bold' }}>
            ORIGINAL LANGUAGE RESOURCES
          </div>
          <h1 style={{ margin: '2px 0 0 0', fontSize: 24, color: '#1E2D3D' }}>
            Relational Bible &amp; Lexical Dictionary
          </h1>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            onClick={() => setView('reader')}
            style={{
              padding: '9px 16px',
              borderRadius: 6,
              border: '1px solid #C5A059',
              background: view === 'reader' ? '#1E2D3D' : '#FFF',
              color: view === 'reader' ? '#FFF' : '#1E2D3D',
              fontWeight: 'bold',
              cursor: 'pointer',
              fontFamily: 'sans-serif',
              fontSize: 13
            }}
          >
            3-Column Bible &amp; Semantic Web
          </button>
          <button
            onClick={() => setView('lexicon')}
            style={{
              padding: '9px 16px',
              borderRadius: 6,
              border: '1px solid #C5A059',
              background: view === 'lexicon' ? '#1E2D3D' : '#FFF',
              color: view === 'lexicon' ? '#FFF' : '#1E2D3D',
              fontWeight: 'bold',
              cursor: 'pointer',
              fontFamily: 'sans-serif',
              fontSize: 13
            }}
          >
            Alphabetical Bible Lexicon (α–ω / א–ת)
          </button>
        </div>
      </header>

      {/* ================================================================= */}
      {/* VIEW 1: THREE SIDE-BY-SIDE COLUMNS + RADIAL SEMANTIC WEB          */}
      {/* ================================================================= */}
      {view === 'reader' && (
        <div>
          {/* Scripture Selector Bar */}
          <div style={{ background: '#FFF', border: '1px solid #D8CFC0', borderRadius: 8, padding: '10px 14px', marginBottom: 16, display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <span style={{ fontSize: 12, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#8A6205', textTransform: 'uppercase' }}>
              Select Passage:
            </span>
            <select
              value={bookCode}
              onChange={e => {
                setBookCode(e.target.value);
                setChapter(1);
                setVerse(1);
              }}
              style={{ padding: '7px 10px', borderRadius: 5, border: '1px solid #C8BFA8', fontSize: 14, fontFamily: 'Georgia, serif' }}
            >
              {BOOKS.map(b => (
                <option key={b.code} value={b.code}>
                  {b.name}
                </option>
              ))}
            </select>
            <label style={{ fontSize: 13, fontFamily: 'sans-serif' }}>
              Ch:{' '}
              <input
                type="number"
                min={1}
                max={currentBookObj.chapters}
                value={chapter}
                onChange={e => setChapter(Math.max(1, Number(e.target.value)))}
                style={{ width: 54, padding: '6px 8px', borderRadius: 5, border: '1px solid #C8BFA8' }}
              />
            </label>
            <label style={{ fontSize: 13, fontFamily: 'sans-serif' }}>
              Vs:{' '}
              <input
                type="number"
                min={1}
                max={176}
                value={verse}
                onChange={e => setVerse(Math.max(1, Number(e.target.value)))}
                style={{ width: 54, padding: '6px 8px', borderRadius: 5, border: '1px solid #C8BFA8' }}
              />
            </label>

            {/* Quick Preset Verses */}
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginLeft: 'auto' }}>
              {[
                { label: 'Ephesians 2:8', b: 'EPH', c: 2, v: 8 },
                { label: 'Romans 3:22', b: 'ROM', c: 3, v: 22 },
                { label: 'Proverbs 1:7', b: 'PROV', c: 1, v: 7 },
                { label: 'Genesis 2:2', b: 'GEN', c: 2, v: 2 },
                { label: 'Matthew 11:28', b: 'MAT', c: 11, v: 28 }
              ].map(p => (
                <button
                  key={p.label}
                  onClick={() => {
                    setBookCode(p.b);
                    setChapter(p.c);
                    setVerse(p.v);
                  }}
                  style={{
                    padding: '4px 10px',
                    borderRadius: 14,
                    border: '1px solid #C5A059',
                    background: bookCode === p.b && chapter === p.c && verse === p.v ? '#FDF5DF' : '#FAF8F2',
                    fontSize: 12,
                    cursor: 'pointer',
                    fontFamily: 'sans-serif'
                  }}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {loadingVerse && (
            <div style={{ padding: 12, fontFamily: 'sans-serif', fontSize: 13, color: '#8A6205' }}>
              Loading parallel English, Greek &amp; Hebrew texts...
            </div>
          )}

          {/* THREE SIDE-BY-SIDE COLUMNS: ENGLISH | GREEK | HEBREW */}
          {parallelData?.verse && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 14, marginBottom: 22 }}>
              {/* COLUMN 1: ENGLISH */}
              <div style={{ background: '#FFF', border: '1px solid #D8CFC0', borderTop: '4px solid #B8860B', borderRadius: 6, padding: 16 }}>
                <div style={{ fontSize: 11, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#8A6205', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8 }}>
                  1. English (WEB) &bull; Tap a Word
                </div>
                <div style={{ fontSize: 18, lineHeight: 1.8, display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                  {parallelData.englishTokens?.map(et => {
                    const active = et.linkedToken && selectedWord?.strongs_id === et.linkedToken.strongs_id;
                    return (
                      <span
                        key={et.id}
                        onClick={() => et.linkedToken && setSelectedWord(et.linkedToken)}
                        style={{
                          padding: '2px 6px',
                          borderRadius: 4,
                          cursor: et.linkedToken ? 'pointer' : 'default',
                          background: active ? '#F5D36C' : et.linkedToken ? '#F4ECE0' : 'transparent',
                          borderBottom: et.linkedToken ? '2px solid #B8860B' : 'none',
                          fontWeight: active ? 'bold' : 'normal'
                        }}
                      >
                        {et.word}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* COLUMN 2: GREEK */}
              <div style={{ background: '#FFF', border: '1px solid #D8CFC0', borderTop: '4px solid #1E2D3D', borderRadius: 6, padding: 16 }}>
                <div style={{ fontSize: 11, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#1E2D3D', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8 }}>
                  2. Greek ({parallelData.verse.testament === 'OT' ? 'Septuagint LXX' : 'Koine NT'}) &bull; Tap a Word
                </div>
                <div style={{ fontSize: 20, lineHeight: 1.85, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {parallelData.greekTokens?.map(gt => {
                    const active = selectedWord?.id === gt.id || selectedWord?.strongs_id === gt.strongs_id;
                    return (
                      <span
                        key={gt.id}
                        onClick={() => setSelectedWord(gt)}
                        style={{
                          padding: '2px 7px',
                          borderRadius: 4,
                          cursor: 'pointer',
                          background: active ? '#F5D36C' : '#F2F4F7',
                          borderBottom: '2px solid #1E2D3D',
                          fontWeight: active ? 'bold' : 'normal'
                        }}
                      >
                        {gt.word}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* COLUMN 3: HEBREW */}
              <div style={{ background: '#FFF', border: '1px solid #D8CFC0', borderTop: '4px solid #1F6E6E', borderRadius: 6, padding: 16 }}>
                <div style={{ fontSize: 11, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#1F6E6E', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8 }}>
                  3. Hebrew ({parallelData.verse.testament === 'OT' ? 'Original WLC' : 'Delitzsch NT'}) &bull; Tap a Word
                </div>
                <div dir="rtl" style={{ fontSize: 23, lineHeight: 1.9, display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                  {parallelData.hebrewTokens?.length > 0 ? (
                    parallelData.hebrewTokens.map(ht => {
                      const active = selectedWord?.id === ht.id || selectedWord?.strongs_id === ht.strongs_id;
                      return (
                        <span
                          key={ht.id}
                          onClick={() => setSelectedWord(ht)}
                          style={{
                            padding: '2px 7px',
                            borderRadius: 4,
                            cursor: 'pointer',
                            background: active ? '#F5D36C' : '#EEF5F5',
                            borderBottom: '2px solid #1F6E6E',
                            fontWeight: active ? 'bold' : 'normal'
                          }}
                        >
                          {ht.word}
                        </span>
                      );
                    })
                  ) : (
                    <span>{parallelData.verse.hebrew_text}</span>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* RADIAL SEMANTIC WEB + RELATIONAL & ROOT BREAKDOWN */}
          {selectedWord && (
            <div style={{ background: '#FAF6EC', border: '2px solid #C5A059', borderRadius: 10, padding: 22 }}>
              <div style={{ textAlign: 'center', marginBottom: 18 }}>
                <div style={{ fontSize: 12, fontFamily: 'sans-serif', letterSpacing: 2, color: '#7A2E2E', fontWeight: 'bold', textTransform: 'uppercase' }}>
                  BIBLICAL UNDERSTANDING &amp; SEMANTIC RANGE OF
                </div>
                <h2 style={{ margin: '4px 0', fontSize: 26, color: '#1E2D3D' }}>
                  {selectedWord.lemma} ({selectedWord.transliteration}) &mdash; {selectedWord.strongs_id}
                </h2>
              </div>

              {/* Hub-and-Spoke Radial Diagram Layout */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16, alignItems: 'center' }}>
                {/* Left Spokes */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {leftSpokes.map((g, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ flex: 1, background: '#FFF', border: '1.5px solid #B8A88A', borderRadius: 6, padding: '10px 14px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: 14, color: '#1E2D3D', textTransform: 'uppercase' }}>
                          <span>&ldquo;{g.english_gloss}&rdquo;</span>
                          <span style={{ color: '#8A6205', fontSize: 12 }}>{g.occurrence_count}&times;</span>
                        </div>
                        {g.usage_note && <div style={{ fontSize: 12, color: '#4A4842', marginTop: 3 }}>{g.usage_note}</div>}
                      </div>
                      <span style={{ fontSize: 18, color: '#8C8577', fontWeight: 'bold' }}>&larr;</span>
                    </div>
                  ))}
                </div>

                {/* Center Gold Medallion Hub */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <div
                    style={{
                      width: 215,
                      height: 215,
                      borderRadius: '50%',
                      background: '#FFFDF8',
                      border: '6px double #C5A059',
                      boxShadow: '0 4px 16px rgba(184, 134, 11, 0.18)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      textAlign: 'center',
                      padding: 16
                    }}
                  >
                    <span style={{ fontSize: 11, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#8A6205', letterSpacing: 1 }}>
                      {(selectedWord.language || 'ORIGINAL').toUpperCase()} ROOT
                    </span>
                    <div style={{ fontSize: 30, fontWeight: 'bold', color: '#1E2D3D', margin: '4px 0' }}>
                      {selectedWord.lemma}
                    </div>
                    <div style={{ fontSize: 14, fontStyle: 'italic', color: '#4A5560' }}>
                      {selectedWord.transliteration}
                    </div>
                    <div style={{ marginTop: 8, background: '#FDF5DF', border: '1px solid #C5A059', borderRadius: 12, padding: '3px 10px', fontSize: 11, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#7A5404' }}>
                      {selectedWord.relational_direction}
                    </div>
                  </div>
                </div>

                {/* Right Spokes */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {rightSpokes.map((g, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 18, color: '#8C8577', fontWeight: 'bold' }}>&rarr;</span>
                      <div style={{ flex: 1, background: '#FFF', border: '1.5px solid #B8A88A', borderRadius: 6, padding: '10px 14px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: 14, color: '#1E2D3D', textTransform: 'uppercase' }}>
                          <span>&ldquo;{g.english_gloss}&rdquo;</span>
                          <span style={{ color: '#8A6205', fontSize: 12 }}>{g.occurrence_count}&times;</span>
                        </div>
                        {g.usage_note && <div style={{ fontSize: 12, color: '#4A4842', marginTop: 3 }}>{g.usage_note}</div>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Strip: True Meaning, Relational Action & Side-by-Side Hebrew/Greek Root Comparison */}
              <div style={{ marginTop: 18, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 14 }}>
                <div style={{ background: '#FFF', border: '1px solid #D8CFC0', borderRadius: 6, padding: 14 }}>
                  <div style={{ fontSize: 11, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#8A6205', textTransform: 'uppercase' }}>
                    True Meaning &amp; Relational Action ({selectedWord.relational_direction})
                  </div>
                  <p style={{ fontSize: 15, fontWeight: 'bold', margin: '6px 0 4px 0' }}>{selectedWord.core_meaning}</p>
                  <p style={{ fontSize: 13, color: '#3D4650', margin: 0, lineHeight: 1.5 }}>{selectedWord.extended_definition}</p>
                </div>

                <div style={{ background: '#FFF', border: '1px solid #D8CFC0', borderRadius: 6, padding: 14 }}>
                  <div style={{ fontSize: 11, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#1F6E6E', textTransform: 'uppercase' }}>
                    Original Greek &amp; Hebrew Root Connection
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', marginTop: 10, gap: 10 }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 11, fontFamily: 'sans-serif', color: '#5C584F' }}>
                        {selectedWord.language} ({selectedWord.strongs_id})
                      </div>
                      <div style={{ fontSize: 22, fontWeight: 'bold' }}>{selectedWord.lemma}</div>
                      <div style={{ fontSize: 12, fontStyle: 'italic' }}>{selectedWord.transliteration}</div>
                    </div>
                    <div style={{ fontSize: 20, color: '#C5A059', fontWeight: 'bold' }}>&harr;</div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 11, fontFamily: 'sans-serif', color: '#5C584F' }}>
                        {selectedWord.bridge_lemma ? `Linked Root (${selectedWord.bridge_id || ''})` : 'Covenant Counterpart'}
                      </div>
                      <div style={{ fontSize: 22, fontWeight: 'bold' }}>{selectedWord.bridge_lemma || '—'}</div>
                      <div style={{ fontSize: 12, fontStyle: 'italic' }}>{selectedWord.bridge_transliteration || 'Tap related verse to bridge'}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================================================================= */}
      {/* VIEW 2: ALPHABETICAL BIBLE LEXICON + PAGINATION (1 2 3 4 ... 33)  */}
      {/* ================================================================= */}
      {view === 'lexicon' && (
        <div>
          {/* One-Click Full Strong's Database Loader */}
          <div style={{ background: '#FDF7E7', border: '1px solid #C5A059', borderRadius: 8, padding: '12px 16px', marginBottom: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <strong style={{ fontSize: 14, color: '#1E2D3D' }}>
                Full Strong&apos;s Database Loader (G1–G5624 &amp; H1–H8674)
              </strong>
              <div style={{ fontSize: 12, color: '#5C584F', fontFamily: 'sans-serif' }}>
                {bulkStatus || 'Populate every Greek & Hebrew letter with all 14,298 Strong’s entries in Neon PostgreSQL.'}
              </div>
            </div>
            <button
              onClick={runBulkImport}
              disabled={isImporting}
              style={{
                padding: '9px 16px',
                borderRadius: 6,
                border: 'none',
                background: isImporting ? '#8C8577' : '#1E2D3D',
                color: '#FFF',
                fontWeight: 'bold',
                cursor: isImporting ? 'wait' : 'pointer',
                fontFamily: 'sans-serif',
                fontSize: 13
              }}
            >
              {isImporting ? 'Loading Lexicon...' : 'Load All 14,298 Strong’s Entries'}
            </button>
          </div>

          <div style={{ background: '#FFF', border: '1px solid #D8CFC0', borderRadius: 8, padding: 20, marginBottom: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
              <div>
                <div style={{ fontSize: 11, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#8A6205', letterSpacing: 1.2 }}>
                  ORIGINAL LANGUAGE RESOURCES
                </div>
                <h2 style={{ margin: '2px 0', fontSize: 24 }}>
                  {lexLang === 'Greek' ? 'Old & New Testament Greek Lexical Dictionary' : 'Old Testament Hebrew Lexical Dictionary'}
                </h2>
                <div style={{ fontSize: 14, color: '#8A6205', fontWeight: 'bold' }}>
                  {lexSearch ? `Search results for "${lexSearch}"` : `Browse by Letter: '${selectedLetter}'`}
                </div>
              </div>

              {/* Greek vs Hebrew Alphabet Switch */}
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  onClick={() => {
                    setLexLang('Greek');
                    setSelectedLetter('α');
                    setLexSearch('');
                  }}
                  style={{
                    padding: '8px 16px',
                    borderRadius: 6,
                    border: '1px solid #C5A059',
                    background: lexLang === 'Greek' ? '#D9A72E' : '#FAF8F2',
                    color: '#1E2D3D',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    fontFamily: 'sans-serif'
                  }}
                >
                  Greek Alphabet (α–ω)
                </button>
                <button
                  onClick={() => {
                    setLexLang('Hebrew');
                    setSelectedLetter('א');
                    setLexSearch('');
                  }}
                  style={{
                    padding: '8px 16px',
                    borderRadius: 6,
                    border: '1px solid #C5A059',
                    background: lexLang === 'Hebrew' ? '#D9A72E' : '#FAF8F2',
                    color: '#1E2D3D',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    fontFamily: 'sans-serif'
                  }}
                >
                  Hebrew Alphabet (א–ת)
                </button>
              </div>
            </div>

            {/* Search Bar */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
              <input
                type="text"
                value={lexSearch}
                onChange={e => setLexSearch(e.target.value)}
                placeholder={`Search this ${lexLang} lexicon: Enter a word, transliteration, or Strong's number (e.g., G4102, H7673)...`}
                style={{ flex: 1, padding: '10px 14px', borderRadius: 6, border: '1px solid #C8BFA8', fontSize: 15 }}
              />
              {lexSearch && (
                <button
                  onClick={() => setLexSearch('')}
                  style={{ padding: '10px 16px', background: '#D9A72E', border: 'none', borderRadius: 6, fontWeight: 'bold', cursor: 'pointer' }}
                >
                  Clear
                </button>
              )}
            </div>

            {/* Interactive Alphabet Bar */}
            <div style={{ textAlign: 'center', marginBottom: 8, fontSize: 13, fontFamily: 'sans-serif', color: '#5C584F' }}>
              &mdash;&mdash; Choose a {lexLang} letter to browse &mdash;&mdash;
            </div>
            <div dir={lexLang === 'Hebrew' ? 'rtl' : 'ltr'} style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 8, padding: '8px 0' }}>
              {(lexLang === 'Greek' ? GREEK_ALPHABET : HEBREW_ALPHABET).map(char => {
                const isActive = !lexSearch && selectedLetter === char;
                return (
                  <button
                    key={char}
                    onClick={() => {
                      setLexSearch('');
                      setSelectedLetter(char);
                    }}
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 6,
                      border: isActive ? '2px solid #B8860B' : '1px solid transparent',
                      background: isActive ? '#E2AF34' : 'transparent',
                      color: '#1E2D3D',
                      fontSize: 22,
                      fontFamily: 'Georgia, serif',
                      cursor: 'pointer',
                      fontWeight: isActive ? 'bold' : 'normal'
                    }}
                  >
                    {char}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Top Pagination Bar (Matching Reference Screenshot: "962 entries • Page 1 of 33" + [1] [2] [3] [4] ... [33]) */}
          {renderPaginationBar()}

          {/* Strong's Entry Cards Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 14, marginBottom: 18 }}>
            {lexEntries.map(entry => (
              <div
                key={entry.strongs_id}
                onClick={() => openCardInRadialWeb(entry)}
                style={{
                  background: '#FFF',
                  border: '1px solid #D8CFC0',
                  borderRadius: 6,
                  padding: 16,
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                    <div style={{ display: 'flex', gap: 12, alignItems: 'baseline' }}>
                      <div style={{ textAlign: 'center', borderRight: '1px solid #E5DEC9', paddingRight: 10 }}>
                        <div style={{ fontSize: 9, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#8C8577', letterSpacing: 0.5 }}>
                          STRONG&apos;S
                        </div>
                        <div style={{ fontSize: 16, fontWeight: 'bold', color: '#5C584F' }}>{entry.strongs_num}</div>
                      </div>
                      <div>
                        <span style={{ fontSize: 26, fontWeight: 'bold', color: '#1E2D3D' }}>{entry.lemma}</span>{' '}
                        <span style={{ fontSize: 13, color: '#6E6A60', fontStyle: 'italic' }}>{entry.transliteration}</span>
                      </div>
                    </div>
                    <span style={{ background: '#F2ECE0', color: '#7A5404', padding: '3px 9px', borderRadius: 12, fontSize: 11, fontFamily: 'sans-serif', fontWeight: 'bold' }}>
                      {entry.relational_direction}
                    </span>
                  </div>

                  <div style={{ marginTop: 8, fontSize: 13, fontWeight: 'bold', color: '#8A6205' }}>
                    {entry.core_meaning}
                  </div>
                  <p style={{ fontSize: 13, color: '#3D4650', lineHeight: 1.45, margin: '6px 0 12px 0' }}>
                    {entry.extended_definition}
                  </p>
                </div>

                {/* Bottom Translation Frequency Bar */}
                <div style={{ borderTop: '1px solid #EFECE6', paddingTop: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
                  <div style={{ fontSize: 12, fontFamily: 'sans-serif', color: '#5C584F' }}>
                    <strong>WEB</strong>{' '}
                    {entry.gloss_fanout?.length > 0 ? (
                      entry.gloss_fanout.map((g, i) => (
                        <span key={i} style={{ marginRight: 8 }}>
                          {g.english_gloss} <span style={{ color: '#8A6205' }}>&times;{g.occurrence_count}</span>
                        </span>
                      ))
                    ) : (
                      <span>{entry.core_meaning.split(',')[0]}</span>
                    )}
                  </div>
                  <span style={{ fontSize: 11, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#1F6E6E' }}>
                    Open Semantic Web &rarr;
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Pagination Bar */}
          {totalPages > 1 && renderPaginationBar()}
        </div>
      )}
    </div>
  );
}
