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
  { code: '1CH', name: '1 Chronicles', chapters: 29 },
  { code: '2CH', name: '2 Chronicles', chapters: 36 },
  { code: 'EZR', name: 'Ezra', chapters: 10 },
  { code: 'NEH', name: 'Nehemiah', chapters: 13 },
  { code: 'EST', name: 'Esther', chapters: 10 },
  { code: 'JOB', name: 'Job', chapters: 42 },
  { code: 'PSA', name: 'Psalms', chapters: 150 },
  { code: 'PROV', name: 'Proverbs', chapters: 31 },
  { code: 'ECC', name: 'Ecclesiastes', chapters: 12 },
  { code: 'SNG', name: 'Song of Solomon', chapters: 8 },
  { code: 'ISA', name: 'Isaiah', chapters: 66 },
  { code: 'JER', name: 'Jeremiah', chapters: 52 },
  { code: 'LAM', name: 'Lamentations', chapters: 5 },
  { code: 'EZK', name: 'Ezekiel', chapters: 48 },
  { code: 'DAN', name: 'Daniel', chapters: 12 },
  { code: 'HOS', name: 'Hosea', chapters: 14 },
  { code: 'JOL', name: 'Joel', chapters: 3 },
  { code: 'AMO', name: 'Amos', chapters: 9 },
  { code: 'OBA', name: 'Obadiah', chapters: 1 },
  { code: 'JON', name: 'Jonah', chapters: 4 },
  { code: 'MIC', name: 'Micah', chapters: 7 },
  { code: 'NAM', name: 'Nahum', chapters: 3 },
  { code: 'HAB', name: 'Habakkuk', chapters: 3 },
  { code: 'ZEP', name: 'Zephaniah', chapters: 3 },
  { code: 'HAG', name: 'Haggai', chapters: 2 },
  { code: 'ZEC', name: 'Zechariah', chapters: 14 },
  { code: 'MAL', name: 'Malachi', chapters: 4 },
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
  { code: 'PHM', name: 'Philemon', chapters: 1 },
  { code: 'HEB', name: 'Hebrews', chapters: 13 },
  { code: 'JAS', name: 'James', chapters: 5 },
  { code: '1PE', name: '1 Peter', chapters: 5 },
  { code: '2PE', name: '2 Peter', chapters: 3 },
  { code: '1JN', name: '1 John', chapters: 5 },
  { code: '2JN', name: '2 John', chapters: 1 },
  { code: '3JN', name: '3 John', chapters: 1 },
  { code: 'JUD', name: 'Jude', chapters: 1 },
  { code: 'REV', name: 'Revelation', chapters: 22 }
];

const GREEK_ALPHABET = ['α', 'β', 'γ', 'δ', 'ε', 'ζ', 'η', 'θ', 'ι', 'κ', 'λ', 'μ', 'ν', 'ξ', 'ο', 'π', 'ρ', 'σ', 'τ', 'υ', 'φ', 'χ', 'ψ', 'ω'];
const HEBREW_ALPHABET = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט', 'י', 'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ', 'ק', 'ר', 'ש', 'ת'];
const ITEMS_PER_PAGE = 30;

function buildPageNumbers(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  if (current <= 4) return [1, 2, 3, 4, 5, '...', total];
  if (current >= total - 3) return [1, '...', total - 4, total - 3, total - 2, total - 1, total];
  return [1, '...', current - 1, current, current + 1, '...', total];
}

function TranslationPlaque({ gloss }) {
  return (
    <div
      style={{
        background: '#FFFDF8',
        border: '1.5px solid #8E836E',
        boxShadow: 'inset 0 0 0 2px #FAF6EC, inset 0 0 0 3px #B8AB94, 0 2px 6px rgba(30,45,61,0.06)',
        borderRadius: 4,
        padding: '9px 14px',
        textAlign: 'center',
        minWidth: 195,
        maxWidth: 260
      }}
    >
      <div style={{ fontWeight: 'bold', fontSize: 13.5, color: '#1E2D3D', letterSpacing: 0.4, textTransform: 'uppercase', fontFamily: 'sans-serif' }}>
        {gloss.english_gloss}{' '}
        {gloss.occurrence_count > 1 && (
          <span style={{ color: '#8A6205', fontSize: 11 }}>({gloss.occurrence_count}&times;)</span>
        )}
      </div>
      {gloss.usage_note && (
        <div style={{ fontSize: 11.5, color: '#3D4650', marginTop: 2, fontFamily: 'Georgia, serif' }}>
          {gloss.usage_note}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [view, setView] = useState('reader');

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

  // Tyndale House STEPBible Upgrade State
  const [upgradeStatus, setUpgradeStatus] = useState('');
  const [isUpgrading, setIsUpgrading] = useState(false);

  // All-66-Books Word Concordance State
  const [concordanceEntry, setConcordanceEntry] = useState(null);
  const [concordanceData, setConcordanceData] = useState(null);
  const [concordancePage, setConcordancePage] = useState(1);
  const [loadingConcordance, setLoadingConcordance] = useState(false);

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
    return () => { active = false; };
  }, [bookCode, chapter, verse]);

  useEffect(() => {
    setCurrentPage(1);
  }, [lexLang, selectedLetter, lexSearch]);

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
    return () => { active = false; };
  }, [view, lexLang, selectedLetter, lexSearch, currentPage]);

  useEffect(() => {
    if (view !== 'concordance' || !concordanceEntry?.strongs_id) return;
    let active = true;
    setLoadingConcordance(true);
    fetch(`/api/occurrences?strongs=${encodeURIComponent(concordanceEntry.strongs_id)}&page=${concordancePage}`)
      .then(res => res.json())
      .then(json => {
        if (active) setConcordanceData(json);
      })
      .finally(() => {
        if (active) setLoadingConcordance(false);
      });
    return () => { active = false; };
  }, [view, concordanceEntry, concordancePage]);

  const runStepBibleUpgrade = async () => {
    if (isUpgrading) return;
    setIsUpgrading(true);
    try {
      for (const lang of ['Greek', 'Hebrew']) {
        let offset = 0;
        let done = false;
        while (!done) {
          setUpgradeStatus(`Upgrading ${lang} lexicon with Tyndale STEPBible (${offset} entries)...`);
          const res = await fetch(`/api/upgrade-stepbible?lang=${lang}&offset=${offset}&limit=500`, {
            method: 'POST'
          });
          const json = await res.json();
          if (!res.ok) throw new Error(json.error || 'Upgrade failed');
          offset = json.nextOffset;
          done = json.done;
          setUpgradeStatus(`Upgrading ${lang}: ${offset} / ${json.totalAvailable} scholarly entries...`);
        }
      }
      setUpgradeStatus('Complete! All 14,298 Greek & Hebrew roots upgraded to Tyndale House STEPBible scholarly glosses.');
      setCurrentPage(1);
    } catch (err) {
      setUpgradeStatus(`Upgrade Error: ${err.message}`);
    } finally {
      setIsUpgrading(false);
    }
  };

  const openWordConcordance = entry => {
    setConcordanceEntry(entry);
    setConcordanceData(null);
    setConcordancePage(1);
    setView('concordance');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const jumpToThreeColumnVerse = (bCode, ch, vs) => {
    setBookCode(bCode);
    setChapter(ch);
    setVerse(vs);
    setView('reader');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePageChange = newPage => {
    const target = Math.max(1, Math.min(totalPages, newPage));
    setCurrentPage(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentBookObj = BOOKS.find(b => b.code === bookCode) || BOOKS[0];
  const allGlosses =
    selectedWord?.gloss_fanout?.length > 0
      ? selectedWord.gloss_fanout
      : (selectedWord?.core_meaning || '')
          .split(/[,;]/)
          .map(s => s.trim())
          .filter(Boolean)
          .map(g => ({
            english_gloss: g,
            occurrence_count: 1,
            usage_note: `${selectedWord?.lemma || ''} (${selectedWord?.transliteration || ''})`
          }));

  const bottomGloss = allGlosses.length >= 3 ? allGlosses[allGlosses.length - 1] : null;
  const sideGlosses = bottomGloss ? allGlosses.slice(0, -1) : allGlosses;
  const leftCount = Math.ceil(sideGlosses.length / 2);
  const leftGlosses = sideGlosses.slice(0, leftCount);
  const rightGlosses = sideGlosses.slice(leftCount);

  const getLeftArrowSymbol = (idx, total) => (total === 1 ? '←' : idx === 0 ? '↖' : idx === total - 1 ? '↙' : '←');
  const getRightArrowSymbol = (idx, total) => (total === 1 ? '→' : idx === 0 ? '↗' : idx === total - 1 ? '↘' : '→');
  const pageButtons = buildPageNumbers(currentPage, totalPages);

  const renderPaginationBar = () => (
    <div style={{ marginBottom: 14, fontFamily: 'sans-serif' }}>
      <div style={{ fontSize: 14, color: '#3D4650', marginBottom: 8 }}>
        {loadingLex ? 'Loading Strong’s entries...' : <><strong>{totalEntries.toLocaleString()}</strong> entries &bull; Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong></>}
      </div>
      {totalPages > 1 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          <button disabled={currentPage === 1} onClick={() => handlePageChange(currentPage - 1)} style={{ padding: '6px 11px', borderRadius: 4, border: '1px solid #D8CFC0', background: '#FFF', color: currentPage === 1 ? '#B0A898' : '#1E2D3D', cursor: currentPage === 1 ? 'not-allowed' : 'pointer', fontSize: 13 }}>&larr; Prev</button>
          {pageButtons.map((item, idx) =>
            item === '...' ? (
              <span key={`ellipsis-${idx}`} style={{ padding: '0 6px', color: '#8C8577', fontWeight: 'bold' }}>...</span>
            ) : (
              <button key={item} onClick={() => handlePageChange(item)} style={{ minWidth: 34, height: 34, borderRadius: 4, border: '1px solid #C8BFA8', background: currentPage === item ? '#63686E' : '#EAE6DF', color: currentPage === item ? '#FFF' : '#1E2D3D', fontWeight: 'bold', fontSize: 14, cursor: 'pointer' }}>{item}</button>
            )
          )}
          <button disabled={currentPage === totalPages} onClick={() => handlePageChange(currentPage + 1)} style={{ padding: '6px 11px', borderRadius: 4, border: '1px solid #D8CFC0', background: '#FFF', color: currentPage === totalPages ? '#B0A898' : '#1E2D3D', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer', fontSize: 13 }}>Next &rarr;</button>
        </div>
      )}
    </div>
  );
  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '18px 20px', background: '#FAF8F2', minHeight: '100vh', color: '#1E2D3D', fontFamily: 'Georgia, serif' }}>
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
          <button onClick={() => setView('reader')} style={{ padding: '9px 16px', borderRadius: 6, border: '1px solid #C5A059', background: view === 'reader' ? '#1E2D3D' : '#FFF', color: view === 'reader' ? '#FFF' : '#1E2D3D', fontWeight: 'bold', cursor: 'pointer', fontFamily: 'sans-serif', fontSize: 13 }}>
            3-Column Bible &amp; Semantic Web
          </button>
          <button onClick={() => setView('lexicon')} style={{ padding: '9px 16px', borderRadius: 6, border: '1px solid #C5A059', background: view === 'lexicon' ? '#1E2D3D' : '#FFF', color: view === 'lexicon' ? '#FFF' : '#1E2D3D', fontWeight: 'bold', cursor: 'pointer', fontFamily: 'sans-serif', fontSize: 13 }}>
            Alphabetical Bible Lexicon (α–ω / א–ת)
          </button>
          {concordanceEntry && (
            <button onClick={() => setView('concordance')} style={{ padding: '9px 16px', borderRadius: 6, border: '1px solid #1F6E6E', background: view === 'concordance' ? '#1F6E6E' : '#EEF5F5', color: view === 'concordance' ? '#FFF' : '#1F6E6E', fontWeight: 'bold', cursor: 'pointer', fontFamily: 'sans-serif', fontSize: 13 }}>
              66-Book Concordance: {concordanceEntry.lemma} ({concordanceEntry.strongs_id})
            </button>
          )}
        </div>
      </header>

      {/* ================================================================= */}
      {/* VIEW 1: 3-COLUMN PARALLEL BIBLE + OUTWARD-ARROW SEMANTIC WHEEL    */}
      {/* ================================================================= */}
      {view === 'reader' && (
        <div>
          <div style={{ background: '#FFF', border: '1px solid #D8CFC0', borderRadius: 8, padding: '10px 14px', marginBottom: 16, display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <span style={{ fontSize: 12, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#8A6205', textTransform: 'uppercase' }}>
              Select Passage:
            </span>
            <select value={bookCode} onChange={e => { setBookCode(e.target.value); setChapter(1); setVerse(1); }} style={{ padding: '7px 10px', borderRadius: 5, border: '1px solid #C8BFA8', fontSize: 14, fontFamily: 'Georgia, serif' }}>
              {BOOKS.map(b => <option key={b.code} value={b.code}>{b.name}</option>)}
            </select>
            <label style={{ fontSize: 13, fontFamily: 'sans-serif' }}>
              Ch: <input type="number" min={1} max={currentBookObj.chapters} value={chapter} onChange={e => setChapter(Math.max(1, Number(e.target.value)))} style={{ width: 54, padding: '6px 8px', borderRadius: 5, border: '1px solid #C8BFA8' }} />
            </label>
            <label style={{ fontSize: 13, fontFamily: 'sans-serif' }}>
              Vs: <input type="number" min={1} max={176} value={verse} onChange={e => setVerse(Math.max(1, Number(e.target.value)))} style={{ width: 54, padding: '6px 8px', borderRadius: 5, border: '1px solid #C8BFA8' }} />
            </label>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginLeft: 'auto' }}>
              {[
                { label: 'Ephesians 2:8', b: 'EPH', c: 2, v: 8 },
                { label: 'Romans 3:22', b: 'ROM', c: 3, v: 22 },
                { label: 'Proverbs 1:7', b: 'PROV', c: 1, v: 7 },
                { label: 'Genesis 2:2', b: 'GEN', c: 2, v: 2 },
                { label: '1 Peter 1:1', b: '1PE', c: 1, v: 1 }
              ].map(p => (
                <button key={p.label} onClick={() => { setBookCode(p.b); setChapter(p.c); setVerse(p.v); }} style={{ padding: '4px 10px', borderRadius: 14, border: '1px solid #C5A059', background: bookCode === p.b && chapter === p.c && verse === p.v ? '#FDF5DF' : '#FAF8F2', fontSize: 12, cursor: 'pointer', fontFamily: 'sans-serif' }}>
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

          {parallelData?.verse && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 14, marginBottom: 22 }}>
              <div style={{ background: '#FFF', border: '1px solid #D8CFC0', borderTop: '4px solid #B8860B', borderRadius: 6, padding: 16 }}>
                <div style={{ fontSize: 11, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#8A6205', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8 }}>
                  1. English (WEB) &bull; Tap a Word
                </div>
                <div style={{ fontSize: 18, lineHeight: 1.8, display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                  {parallelData.englishTokens?.map(et => {
                    const active = et.linkedToken && selectedWord?.strongs_id === et.linkedToken.strongs_id;
                    return (
                      <span key={et.id} onClick={() => et.linkedToken && setSelectedWord(et.linkedToken)} style={{ padding: '2px 6px', borderRadius: 4, cursor: et.linkedToken ? 'pointer' : 'default', background: active ? '#F5D36C' : et.linkedToken ? '#F4ECE0' : 'transparent', borderBottom: et.linkedToken ? '2px solid #B8860B' : 'none', fontWeight: active ? 'bold' : 'normal' }}>
                        {et.word}
                      </span>
                    );
                  })}
                </div>
              </div>

              <div style={{ background: '#FFF', border: '1px solid #D8CFC0', borderTop: '4px solid #1E2D3D', borderRadius: 6, padding: 16 }}>
                <div style={{ fontSize: 11, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#1E2D3D', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8 }}>
                  2. Greek ({parallelData.verse.testament === 'OT' ? 'Septuagint LXX' : 'Koine NT'}) &bull; Tap a Word
                </div>
                <div style={{ fontSize: 20, lineHeight: 1.85, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {parallelData.greekTokens?.length > 0 ? parallelData.greekTokens.map(gt => {
                    const active = selectedWord?.id === gt.id || selectedWord?.strongs_id === gt.strongs_id;
                    return (
                      <span key={gt.id} onClick={() => setSelectedWord(gt)} style={{ padding: '2px 7px', borderRadius: 4, cursor: 'pointer', background: active ? '#F5D36C' : '#F2F4F7', borderBottom: '2px solid #1E2D3D', fontWeight: active ? 'bold' : 'normal' }}>
                        {gt.word}
                      </span>
                    );
                  }) : <span style={{ fontSize: 15, color: '#5C584F' }}>{parallelData.verse.greek_text}</span>}
                </div>
              </div>

              <div style={{ background: '#FFF', border: '1px solid #D8CFC0', borderTop: '4px solid #1F6E6E', borderRadius: 6, padding: 16 }}>
                <div style={{ fontSize: 11, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#1F6E6E', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8 }}>
                  3. Hebrew ({parallelData.verse.testament === 'OT' ? 'Original WLC' : 'Hebrew NT'}) &bull; Tap a Word
                </div>
                <div dir="rtl" style={{ fontSize: 23, lineHeight: 1.9, display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                  {parallelData.hebrewTokens?.length > 0 ? parallelData.hebrewTokens.map(ht => {
                    const active = selectedWord?.id === ht.id || selectedWord?.strongs_id === ht.strongs_id;
                    return (
                      <span key={ht.id} onClick={() => setSelectedWord(ht)} style={{ padding: '2px 7px', borderRadius: 4, cursor: 'pointer', background: active ? '#F5D36C' : '#EEF5F5', borderBottom: '2px solid #1F6E6E', fontWeight: active ? 'bold' : 'normal' }}>
                        {ht.word}
                      </span>
                    );
                  }) : <span style={{ fontSize: 15, color: '#5C584F', direction: 'ltr' }}>{parallelData.verse.hebrew_text}</span>}
                </div>
              </div>
            </div>
          )}

          {selectedWord && (
            <div style={{ background: '#FAF6EC', border: '2px solid #C5A059', borderRadius: 10, padding: '24px 20px' }}>
              <div style={{ textAlign: 'center', marginBottom: 18 }}>
                <div style={{ fontSize: 12, fontFamily: 'sans-serif', letterSpacing: 2, color: '#7A2E2E', fontWeight: 'bold', textTransform: 'uppercase' }}>
                  BIBLICAL UNDERSTANDING &amp; ALL ENGLISH TRANSLATIONS OF
                </div>
                <h2 style={{ margin: '4px 0 8px 0', fontSize: 25, color: '#1E2D3D' }}>
                  {selectedWord.lemma} ({selectedWord.transliteration}) &bull; {selectedWord.strongs_id}
                </h2>
                {selectedWord.strongs_id && !selectedWord.strongs_id.endsWith('UNLINKED') && (
                  <button onClick={() => openWordConcordance(selectedWord)} style={{ padding: '6px 14px', borderRadius: 16, border: '1px solid #1F6E6E', background: '#EEF5F5', color: '#1F6E6E', fontFamily: 'sans-serif', fontSize: 12, fontWeight: 'bold', cursor: 'pointer' }}>
                    See All Verses Across All 66 Books &rarr;
                  </button>
                )}
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', gap: 18 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-end' }}>
                  {leftGlosses.map((g, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <TranslationPlaque gloss={g} />
                      <span style={{ fontSize: 24, color: '#5F6B68', fontWeight: 'bold', lineHeight: 1 }}>
                        {getLeftArrowSymbol(i, leftGlosses.length)}
                      </span>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ width: 230, height: 230, borderRadius: '50%', background: '#FFFDF8', border: '5px solid #C5A059', boxShadow: 'inset 0 0 0 5px #FAF6EC, inset 0 0 0 7px #D4B475, 0 4px 16px rgba(184, 134, 11, 0.16)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 16 }}>
                    <span style={{ fontSize: 10, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#8A6205', letterSpacing: 1.2 }}>
                      {(selectedWord.language || 'ROOT').toUpperCase()} &bull; {selectedWord.strongs_id}
                    </span>
                    <div style={{ fontSize: 34, fontWeight: 'bold', color: '#1E2D3D', margin: '4px 0 2px 0' }}>
                      {selectedWord.lemma}
                    </div>
                    <div style={{ fontSize: 14, fontStyle: 'italic', color: '#4A5560' }}>
                      {selectedWord.transliteration}
                    </div>
                    <div style={{ marginTop: 10, background: '#1E2D3D', borderRadius: 12, padding: '3px 12px', fontSize: 11, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#FFF' }}>
                      {selectedWord.relational_direction}
                    </div>
                  </div>

                  {bottomGloss && (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: 8, gap: 6 }}>
                      <span style={{ fontSize: 24, color: '#5F6B68', fontWeight: 'bold', lineHeight: 1 }}>&darr;</span>
                      <TranslationPlaque gloss={bottomGloss} />
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}>
                  {rightGlosses.map((g, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ fontSize: 24, color: '#5F6B68', fontWeight: 'bold', lineHeight: 1 }}>
                        {getRightArrowSymbol(i, rightGlosses.length)}
                      </span>
                      <TranslationPlaque gloss={g} />
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: 22, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 14 }}>
                <div style={{ background: '#FFF', border: '1px solid #D8CFC0', borderRadius: 6, padding: 14 }}>
                  <div style={{ fontSize: 11, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#8A6205', textTransform: 'uppercase' }}>
                    True Meaning &amp; Relational Action ({selectedWord.relational_direction})
                  </div>
                  <p style={{ fontSize: 15, fontWeight: 'bold', margin: '6px 0 4px 0' }}>
                    {selectedWord.core_meaning}
                  </p>
                  <p style={{ fontSize: 13, color: '#3D4650', margin: 0, lineHeight: 1.5 }}>
                    {selectedWord.extended_definition}
                  </p>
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
      {/* VIEW 2: ALPHABETICAL BIBLE LEXICON + STEPBIBLE UPGRADE BAR        */}
      {/* ================================================================= */}
      {view === 'lexicon' && (
        <div>
          <div style={{ background: '#EEF5F5', border: '1px solid #1F6E6E', borderRadius: 8, padding: '12px 16px', marginBottom: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <strong style={{ fontSize: 14, color: '#1E2D3D' }}>
                Tyndale House Cambridge (STEPBible) Scholarly Lexicon Upgrade
              </strong>
              <div style={{ fontSize: 12, color: '#3D4650', fontFamily: 'sans-serif' }}>
                {upgradeStatus || 'Upgrade all 14,298 Greek & Hebrew entries with clean, sermon-accurate scholarly glosses.'}
              </div>
            </div>
            <button
              onClick={runStepBibleUpgrade}
              disabled={isUpgrading}
              style={{
                padding: '9px 16px',
                borderRadius: 6,
                border: 'none',
                background: isUpgrading ? '#8C8577' : '#1F6E6E',
                color: '#FFF',
                fontWeight: 'bold',
                cursor: isUpgrading ? 'wait' : 'pointer',
                fontFamily: 'sans-serif',
                fontSize: 13
              }}
            >
              {isUpgrading ? 'Upgrading Lexicon...' : 'Upgrade to STEPBible Glosses'}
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
              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => { setLexLang('Greek'); setSelectedLetter('α'); setLexSearch(''); }} style={{ padding: '8px 16px', borderRadius: 6, border: '1px solid #C5A059', background: lexLang === 'Greek' ? '#D9A72E' : '#FAF8F2', color: '#1E2D3D', fontWeight: 'bold', cursor: 'pointer', fontFamily: 'sans-serif' }}>
                  Greek Alphabet (α–ω)
                </button>
                <button onClick={() => { setLexLang('Hebrew'); setSelectedLetter('א'); setLexSearch(''); }} style={{ padding: '8px 16px', borderRadius: 6, border: '1px solid #C5A059', background: lexLang === 'Hebrew' ? '#D9A72E' : '#FAF8F2', color: '#1E2D3D', fontWeight: 'bold', cursor: 'pointer', fontFamily: 'sans-serif' }}>
                  Hebrew Alphabet (א–ת)
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
              <input type="text" value={lexSearch} onChange={e => setLexSearch(e.target.value)} placeholder={`Search this ${lexLang} lexicon: Enter a word, transliteration, or Strong's number (e.g., G4102, H7673)...`} style={{ flex: 1, padding: '10px 14px', borderRadius: 6, border: '1px solid #C8BFA8', fontSize: 15 }} />
              {lexSearch && (
                <button onClick={() => setLexSearch('')} style={{ padding: '10px 16px', background: '#D9A72E', border: 'none', borderRadius: 6, fontWeight: 'bold', cursor: 'pointer' }}>
                  Clear
                </button>
              )}
            </div>

            <div style={{ textAlign: 'center', marginBottom: 8, fontSize: 13, fontFamily: 'sans-serif', color: '#5C584F' }}>
              &mdash;&mdash; Choose a {lexLang} letter to browse &mdash;&mdash;
            </div>
            <div dir={lexLang === 'Hebrew' ? 'rtl' : 'ltr'} style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 8, padding: '8px 0' }}>
              {(lexLang === 'Greek' ? GREEK_ALPHABET : HEBREW_ALPHABET).map(char => {
                const isActive = !lexSearch && selectedLetter === char;
                return (
                  <button key={char} onClick={() => { setLexSearch(''); setSelectedLetter(char); }} style={{ width: 40, height: 40, borderRadius: 6, border: isActive ? '2px solid #B8860B' : '1px solid transparent', background: isActive ? '#E2AF34' : 'transparent', color: '#1E2D3D', fontSize: 22, fontFamily: 'Georgia, serif', cursor: 'pointer', fontWeight: isActive ? 'bold' : 'normal' }}>
                    {char}
                  </button>
                );
              })}
            </div>
          </div>

          {renderPaginationBar()}

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 14, marginBottom: 18 }}>
            {lexEntries.map(entry => (
              <div key={entry.strongs_id} onClick={() => openWordConcordance(entry)} style={{ background: '#FFF', border: '1px solid #D8CFC0', borderRadius: 6, padding: 16, cursor: 'pointer', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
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
                <div style={{ borderTop: '1px solid #EFECE6', paddingTop: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
                  <div style={{ fontSize: 12, fontFamily: 'sans-serif', color: '#5C584F' }}>
                    <strong>WEB</strong>{' '}
                    {entry.gloss_fanout?.length > 0
                      ? entry.gloss_fanout.map((g, i) => (
                          <span key={i} style={{ marginRight: 8 }}>
                            {g.english_gloss} <span style={{ color: '#8A6205' }}>&times;{g.occurrence_count}</span>
                          </span>
                        ))
                      : <span>{entry.core_meaning.split(',')[0]}</span>}
                  </div>
                  <span style={{ fontSize: 11, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#1F6E6E' }}>
                    All 66 Books &amp; Versions &rarr;
                  </span>
                </div>
              </div>
            ))}
          </div>

          {totalPages > 1 && renderPaginationBar()}
        </div>
      )}

      {/* ================================================================= */}
      {/* VIEW 3: ALL-66-BOOKS CONCORDANCE & MULTI-VERSION OCCURRENCE PAGE  */}
      {/* ================================================================= */}
      {view === 'concordance' && concordanceEntry && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
            <button onClick={() => setView('lexicon')} style={{ padding: '8px 14px', borderRadius: 6, border: '1px solid #C5A059', background: '#FFF', color: '#1E2D3D', fontWeight: 'bold', cursor: 'pointer', fontFamily: 'sans-serif', fontSize: 13 }}>
              &larr; Back to Alphabetical Lexicon
            </button>
            <span style={{ fontSize: 12, fontFamily: 'sans-serif', color: '#5C584F' }}>
              Showing every occurrence across all 66 books in English, Greek &amp; Hebrew
            </span>
          </div>

          <div style={{ background: '#FAF6EC', border: '2px solid #C5A059', borderRadius: 8, padding: 18, marginBottom: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
              <div>
                <div style={{ fontSize: 11, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#8A6205', textTransform: 'uppercase' }}>
                  {concordanceEntry.language} LEXICON &bull; {concordanceEntry.strongs_id} &bull; {concordanceEntry.relational_direction}
                </div>
                <h2 style={{ margin: '4px 0', fontSize: 28 }}>
                  {concordanceEntry.lemma}{' '}
                  <small style={{ fontSize: 17, fontStyle: 'italic', color: '#4A5560', fontWeight: 'normal' }}>
                    ({concordanceEntry.transliteration})
                  </small>
                </h2>
                <div style={{ fontSize: 15, fontWeight: 'bold', color: '#7A2E2E' }}>
                  {concordanceEntry.core_meaning}
                </div>
                <p style={{ fontSize: 14, color: '#3D4650', margin: '6px 0 0 0', lineHeight: 1.5, maxWidth: 820 }}>
                  {concordanceEntry.extended_definition}
                </p>
              </div>

              <div style={{ background: '#FFF', border: '1px solid #D8CFC0', borderRadius: 6, padding: '10px 16px', textAlign: 'center' }}>
                <div style={{ fontSize: 11, fontFamily: 'sans-serif', color: '#5C584F', textTransform: 'uppercase' }}>
                  Total Scripture Verses
                </div>
                <div style={{ fontSize: 26, fontWeight: 'bold', color: '#1E2D3D' }}>
                  {loadingConcordance ? '...' : (concordanceData?.totalOccurrences ?? 0)}
                </div>
              </div>
            </div>

            {concordanceData?.bookBreakdown?.length > 0 && (
              <div style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid #E5DEC9' }}>
                <div style={{ fontSize: 11, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#5C584F', textTransform: 'uppercase', marginBottom: 6 }}>
                  Books Where This Word Appears ({concordanceData.bookBreakdown.length} Books):
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {concordanceData.bookBreakdown.map(b => (
                    <span key={b.book} style={{ background: '#FFF', border: '1px solid #D8CFC0', borderRadius: 12, padding: '3px 10px', fontSize: 12, fontFamily: 'sans-serif' }}>
                      <strong>{b.book}</strong> ({b.count}&times;)
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {loadingConcordance && (
            <div style={{ padding: 20, textAlign: 'center', fontFamily: 'sans-serif', fontSize: 14, color: '#8A6205' }}>
              Searching all 66 books and loading English (WEB + KJV), Greek &amp; Hebrew versions...
            </div>
          )}

          {!loadingConcordance && concordanceData?.verses && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, fontFamily: 'sans-serif', fontSize: 13 }}>
                <div>
                  Showing Page <strong>{concordanceData.page}</strong> of <strong>{concordanceData.totalPages}</strong> ({concordanceData.totalOccurrences} verses)
                </div>
                {concordanceData.totalPages > 1 && (
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button disabled={concordancePage === 1} onClick={() => setConcordancePage(p => Math.max(1, p - 1))} style={{ padding: '5px 12px', borderRadius: 4, border: '1px solid #C8BFA8', background: '#FFF', cursor: concordancePage === 1 ? 'not-allowed' : 'pointer' }}>
                      &larr; Prev Verses
                    </button>
                    <button disabled={concordancePage >= concordanceData.totalPages} onClick={() => setConcordancePage(p => Math.min(concordanceData.totalPages, p + 1))} style={{ padding: '5px 12px', borderRadius: 4, border: '1px solid #C8BFA8', background: '#FFF', cursor: concordancePage >= concordanceData.totalPages ? 'not-allowed' : 'pointer' }}>
                      Next Verses &rarr;
                    </button>
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {concordanceData.verses.map((v, idx) => (
                  <div key={idx} style={{ background: '#FFF', border: '1px solid #D8CFC0', borderLeft: '4px solid #1F6E6E', borderRadius: 6, padding: 16 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
                      <strong style={{ fontSize: 17, color: '#1E2D3D' }}>{v.reference}</strong>
                      <button onClick={() => jumpToThreeColumnVerse(v.book_code, v.chapter, v.verse)} style={{ padding: '5px 12px', borderRadius: 4, border: '1px solid #1E2D3D', background: '#FAF8F2', color: '#1E2D3D', fontFamily: 'sans-serif', fontSize: 12, fontWeight: 'bold', cursor: 'pointer' }}>
                        Inspect Verse in 3-Column Web &rarr;
                      </button>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
                      <div style={{ background: '#FAF8F2', padding: 10, borderRadius: 4 }}>
                        <div style={{ fontSize: 10, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#8A6205', textTransform: 'uppercase' }}>
                          English (WEB)
                        </div>
                        <p style={{ margin: '4px 0 8px 0', fontSize: 14, lineHeight: 1.5 }}>
                          {v.web_text || v.kjv_text}
                        </p>
                        <div style={{ fontSize: 10, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#5C584F', textTransform: 'uppercase' }}>
                          English (KJV)
                        </div>
                        <p style={{ margin: '4px 0 0 0', fontSize: 13.5, lineHeight: 1.5, color: '#3D4650' }}>
                          {v.kjv_text}
                        </p>
                      </div>

                      <div style={{ background: '#F4F7FA', padding: 10, borderRadius: 4 }}>
                        <div style={{ fontSize: 10, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#1E2D3D', textTransform: 'uppercase' }}>
                          Greek ({v.testament === 'OT' ? 'Septuagint LXX' : 'Koine NT'})
                        </div>
                        <p style={{ margin: '4px 0 0 0', fontSize: 16, lineHeight: 1.6 }}>
                          {v.greek_text || '—'}
                        </p>
                      </div>

                      <div style={{ background: '#EEF5F5', padding: 10, borderRadius: 4 }}>
                        <div style={{ fontSize: 10, fontFamily: 'sans-serif', fontWeight: 'bold', color: '#1F6E6E', textTransform: 'uppercase' }}>
                          Hebrew ({v.testament === 'OT' ? 'Original WLC' : 'Hebrew NT'})
                        </div>
                        <p dir="rtl" style={{ margin: '4px 0 0 0', fontSize: 18, lineHeight: 1.65 }}>
                          {v.hebrew_text || '—'}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
