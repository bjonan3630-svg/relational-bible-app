import React, { useState, useEffect } from 'react';
const BOOKS = [
{ code: 'GEN', name: 'Genesis', chapters: 50 }, { code: 'EXO', name: 'Exodus', chapters: 40 },
{ code: 'LEV', name: 'Leviticus', chapters: 27 }, { code: 'NUM', name: 'Numbers', chapters: 36 },
{ code: 'DEU', name: 'Deuteronomy', chapters: 34 }, { code: 'JOS', name: 'Joshua', chapters: 24 },
{ code: 'JDG', name: 'Judges', chapters: 21 }, { code: 'RUT', name: 'Ruth', chapters: 4 },
{ code: '1SA', name: '1 Samuel', chapters: 31 }, { code: '2SA', name: '2 Samuel', chapters: 24 },
{ code: '1KI', name: '1 Kings', chapters: 22 }, { code: '2KI', name: '2 Kings', chapters: 25 },
{ code: '1CH', name: '1 Chronicles', chapters: 29 }, { code: '2CH', name: '2 Chronicles', chapters: 36 },
{ code: 'EZR', name: 'Ezra', chapters: 10 }, { code: 'NEH', name: 'Nehemiah', chapters: 13 },
{ code: 'EST', name: 'Esther', chapters: 10 }, { code: 'JOB', name: 'Job', chapters: 42 },
{ code: 'PSA', name: 'Psalms', chapters: 150 }, { code: 'PROV', name: 'Proverbs', chapters: 31 },
{ code: 'ECC', name: 'Ecclesiastes', chapters: 12 }, { code: 'SNG', name: 'Song of Solomon', chapters: 8 },
{ code: 'ISA', name: 'Isaiah', chapters: 66 }, { code: 'JER', name: 'Jeremiah', chapters: 52 },
{ code: 'LAM', name: 'Lamentations', chapters: 5 }, { code: 'EZK', name: 'Ezekiel', chapters: 48 },
{ code: 'DAN', name: 'Daniel', chapters: 12 }, { code: 'HOS', name: 'Hosea', chapters: 14 },
{ code: 'JOL', name: 'Joel', chapters: 3 }, { code: 'AMO', name: 'Amos', chapters: 9 },
{ code: 'OBA', name: 'Obadiah', chapters: 1 }, { code: 'JON', name: 'Jonah', chapters: 4 },
{ code: 'MIC', name: 'Micah', chapters: 7 }, { code: 'NAM', name: 'Nahum', chapters: 3 },
{ code: 'HAB', name: 'Habakkuk', chapters: 3 }, { code: 'ZEP', name: 'Zephaniah', chapters: 3 },
{ code: 'HAG', name: 'Haggai', chapters: 2 }, { code: 'ZEC', name: 'Zechariah', chapters: 14 },
{ code: 'MAL', name: 'Malachi', chapters: 4 }, { code: 'MAT', name: 'Matthew', chapters: 28 },
{ code: 'MRK', name: 'Mark', chapters: 16 }, { code: 'LUK', name: 'Luke', chapters: 24 },
{ code: 'JHN', name: 'John', chapters: 21 }, { code: 'ACT', name: 'Acts', chapters: 28 },
{ code: 'ROM', name: 'Romans', chapters: 16 }, { code: '1CO', name: '1 Corinthians', chapters: 16 },
{ code: '2CO', name: '2 Corinthians', chapters: 13 }, { code: 'GAL', name: 'Galatians', chapters: 6 },
{ code: 'EPH', name: 'Ephesians', chapters: 6 }, { code: 'PHP', name: 'Philippians', chapters: 4 },
{ code: 'COL', name: 'Colossians', chapters: 4 }, { code: '1TH', name: '1 Thessalonians', chapters: 5 },
{ code: '2TH', name: '2 Thessalonians', chapters: 3 }, { code: '1TI', name: '1 Timothy', chapters: 6 },
{ code: '2TI', name: '2 Timothy', chapters: 4 }, { code: 'TIT', name: 'Titus', chapters: 3 },
{ code: 'PHM', name: 'Philemon', chapters: 1 }, { code: 'HEB', name: 'Hebrews', chapters: 13 },
{ code: 'JAS', name: 'James', chapters: 5 }, { code: '1PE', name: '1 Peter', chapters: 5 },
{ code: '2PE', name: '2 Peter', chapters: 3 }, { code: '1JN', name: '1 John', chapters: 5 },
{ code: '2JN', name: '2 John', chapters: 1 }, { code: '3JN', name: '3 John', chapters: 1 },
{ code: 'JUD', name: 'Jude', chapters: 1 }, { code: 'REV', name: 'Revelation', chapters: 22 }
];
const GREEK_ALPHABET = ['α', 'β', 'γ', 'δ', 'ε', 'ζ', 'η', 'θ', 'ι', 'κ', 'λ', 'μ', 'ν', 'ξ', 'ο', 'π', 'ρ', 'σ', 'τ', 'υ', 'φ', 'χ', 'ψ', 'ω'];
const HEBREW_ALPHABET = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט', 'י', 'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ', 'ק', 'ר', 'ש', 'ת'];
const ITEMS_PER_PAGE = 30;
function stripDiacritics(str = '') {
return str
.normalize('NFD')
.replace(/[\u0300-\u036f\u0591-\u05C7]/g, '')
.toLowerCase();
}
function buildPageNumbers(current, total) {
if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
if (current <= 4) return [1, 2, 3, 4, 5, '...', total];
if (current >= total - 3) return [1, '...', total - 4, total - 3, total - 2, total - 1, total];
return [1, '...', current - 1, current, current + 1, '...', total];
}
function TranslationPlaque({ gloss }) {
return (
{gloss.english_gloss} {gloss.occurrence_count > 1 && <span style={{ color: '#8A6205', fontSize: 11 }}>({gloss.occurrence_count}×)}
{gloss.usage_note && <div style={{ fontSize: 11.5, color: '#3D4650', marginTop: 2, fontFamily: 'Georgia, serif' }}>{gloss.usage_note}
}

);
}
export default function App() {
const [view, setView] = useState('reader');
const [bookCode, setBookCode] = useState('EPH');
const [chapter, setChapter] = useState(2);
const [verse, setVerse] = useState(8);
const [parallelData, setParallelData] = useState(null);
const [selectedWord, setSelectedWord] = useState(null);
const [loadingVerse, setLoadingVerse] = useState(false);
const [lexLang, setLexLang] = useState('Greek');
const [selectedLetter, setSelectedLetter] = useState('α');
const [lexSearch, setLexSearch] = useState('');
const [lexEntries, setLexEntries] = useState([]);
const [totalEntries, setTotalEntries] = useState(0);
const [totalPages, setTotalPages] = useState(1);
const [currentPage, setCurrentPage] = useState(1);
const [loadingLex, setLoadingLex] = useState(false);
const [lexRefreshKey, setLexRefreshKey] = useState(0);
const [upgradeStatus, setUpgradeStatus] = useState('');
const [isUpgrading, setIsUpgrading] = useState(false);
const [concordanceEntry, setConcordanceEntry] = useState(null);
const [concordanceData, setConcordanceData] = useState(null);
const [concordancePage, setConcordancePage] = useState(1);
const [loadingConcordance, setLoadingConcordance] = useState(false);
const [verseError, setVerseError] = useState('');
useEffect(() => {
let active = true;
setLoadingVerse(true);
setVerseError('');
setParallelData(null);
setSelectedWord(null);
fetch(/api/parallel?book=${bookCode}&chapter=${chapter}&verse=${verse})
.then(async res => {
const json = await res.json();
if (!res.ok) throw new Error(json.error || 'Failed to load passage');
return json;
})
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
.catch(err => {
if (active) setVerseError(err.message);
})
.finally(() => {
if (active) setLoadingVerse(false);
});
return () => { active = false; };}, [bookCode, chapter, verse]);
useEffect(() => { setCurrentPage(1); }, [lexLang, selectedLetter, lexSearch]);
useEffect(() => {
if (view !== 'lexicon') return;
let active = true;
setLoadingLex(true);
const cleanLetter = lexSearch ? '' : stripDiacritics(selectedLetter);
const params = new URLSearchParams({
lang: lexLang,
letter: cleanLetter,
q: lexSearch,
page: String(currentPage),
pageSize: String(ITEMS_PER_PAGE)
});
fetch(/api/lexicon?${params.toString()})
.then(res => res.json())
.then(json => {
if (active && json.entries) {
setLexEntries(json.entries);
setTotalEntries(json.totalEntries ?? json.entries.length);
setTotalPages(json.totalPages ?? 1);
}
})
.finally(() => { if (active) setLoadingLex(false); });
return () => { active = false; };
}, [view, lexLang, selectedLetter, lexSearch, currentPage, lexRefreshKey]);
useEffect(() => {
if (view !== 'concordance' || !concordanceEntry?.strongs_id) return;
let active = true;
setLoadingConcordance(true);
fetch(/api/occurrences?strongs=${encodeURIComponent(concordanceEntry.strongs_id)}&page=${concordancePage})
.then(res => res.json())
.then(json => { if (active) setConcordanceData(json); })
.finally(() => { if (active) setLoadingConcordance(false); });
return () => { active = false; };
}, [view, concordanceEntry, concordancePage]);
const runStepBibleUpgrade = async () => {
if (isUpgrading) return;
setIsUpgrading(true);
try {
for (const lang of ['Greek', 'Hebrew']) {
let offset = 0, done = false;
while (!done) {
setUpgradeStatus(Syncing ${lang} lexicon (${offset} entries)...);
const res = await fetch(/api/upgrade-stepbible?lang=${lang}&offset=${offset}&limit=500, { method: 'POST' });
const text = await res.text();
let json;
try { json = JSON.parse(text); } catch { throw new Error('Server timeout during batch — please retry'); }
if (!res.ok) throw new Error(json.error || 'Sync failed');
offset = json.nextOffset;
done = json.done;
setUpgradeStatus(Syncing ${lang}: ${offset} / ${json.totalAvailable} entries...);
}
}
setUpgradeStatus('Complete! All 14,298 Greek & Hebrew entries synced.');
setCurrentPage(1);
setLexRefreshKey(k => k + 1);
} catch (err) {
setUpgradeStatus(Status: ${err.message});
} finally {
setIsUpgrading(false);
}
};
const openWordConcordance = entry => { setConcordanceEntry(entry); setConcordanceData(null); setConcordancePage(1); setView('concordance'); window.scrollTo({ top: 0, behavior: 'smooth' }); };
const jumpToThreeColumnVerse = (bCode, ch, vs) => { setBookCode(bCode); setChapter(ch); setVerse(vs); setView('reader'); window.scrollTo({ top: 0, behavior: 'smooth' }); };
const handlePageChange = newPage => { setCurrentPage(Math.max(1, Math.min(totalPages, newPage))); window.scrollTo({ top: 0, behavior: 'smooth' }); };
const currentBookObj = BOOKS.find(b => b.code === bookCode) || BOOKS [0];
const allGlosses = selectedWord?.gloss_fanout?.length > 0
? selectedWord.gloss_fanout
: (selectedWord?.core_meaning || '').split(/[,;]/).map(s => s.trim()).filter(Boolean).map(g => ({ english_gloss: g, occurrence_count: 1, usage_note: ${selectedWord?.lemma || ''} (${selectedWord?.transliteration || ''}) }));
const bottomGloss = allGlosses.length >= 3 ? allGlosses[allGlosses.length - 1] : null;
const sideGlosses = bottomGloss ? allGlosses.slice(0, -1) : allGlosses;
const leftCount = Math.ceil(sideGlosses.length / 2);
const leftGlosses = sideGlosses.slice(0, leftCount);
const rightGlosses = sideGlosses.slice(leftCount);
const getLeftArrowSymbol = (idx, total) => (total === 1 ? '←' : idx === 0 ? '↖' : idx === total - 1 ? '↙' : '←');
const getRightArrowSymbol = (idx, total) => (total === 1 ? '→' : idx === 0 ? '↗' : idx === total - 1 ? '↘' : '→');
const pageButtons = buildPageNumbers(currentPage, totalPages);
const renderPaginationBar = () => (
{loadingLex ? 'Loading Strong’s entries...' : <>{totalEntries.toLocaleString()} entries • Page {currentPage} of {totalPages}</>}
{totalPages > 1 && (
handlePageChange(currentPage - 1)} style={{ padding: '6px 11px', borderRadius: 4, border: '1px solid #D8CFC0', background: '#FFF', color: currentPage === 1 ? '#B0A898' : '#1E2D3D', cursor: currentPage === 1 ? 'not-allowed' : 'pointer', fontSize: 13 }}>← Prev
{pageButtons.map((item, idx) => item === '...' ? <span key={ellipsis-${idx}} style={{ padding: '0 6px', color: '#8C8577', fontWeight: 'bold' }}>... : (
handlePageChange(item)} style={{ minWidth: 34, height: 34, borderRadius: 4, border: '1px solid #C8BFA8', background: currentPage === item ? '#63686E' : '#EAE6DF', color: currentPage === item ? '#FFF' : '#1E2D3D', fontWeight: 'bold', fontSize: 14, cursor: 'pointer' }}>{item}
))}
handlePageChange(currentPage + 1)} style={{ padding: '6px 11px', borderRadius: 4, border: '1px solid #D8CFC0', background: '#FFF', color: currentPage === totalPages ? '#B0A898' : '#1E2D3D', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer', fontSize: 13 }}>Next →
)}
);
return (
ORIGINAL LANGUAGE RESOURCES
Relational Bible & Lexical Dictionary
setView('reader')} style={{ padding: '9px 16px', borderRadius: 6, border: '1px solid #C5A059', background: view === 'reader' ? '#1E2D3D' : '#FFF', color: view === 'reader' ? '#FFF' : '#1E2D3D', fontWeight: 'bold', cursor: 'pointer', fontFamily: 'sans-serif', fontSize: 13 }}>3-Column Bible & Semantic Web
setView('lexicon')} style={{ padding: '9px 16px', borderRadius: 6, border: '1px solid #C5A059', background: view === 'lexicon' ? '#1E2D3D' : '#FFF', color: view === 'lexicon' ? '#FFF' : '#1E2D3D', fontWeight: 'bold', cursor: 'pointer', fontFamily: 'sans-serif', fontSize: 13 }}>Alphabetical Bible Lexicon (α–ω / א–ת)
{concordanceEntry && (
setView('concordance')} style={{ padding: '9px 16px', borderRadius: 6, border: '1px solid #1F6E6E', background: view === 'concordance' ? '#1F6E6E' : '#EEF5F5', color: view === 'concordance' ? '#FFF' : '#1F6E6E', fontWeight: 'bold', cursor: 'pointer', fontFamily: 'sans-serif', fontSize: 13 }}>66-Book Concordance: {concordanceEntry.lemma} ({concordanceEntry.strongs_id})
)}
{view === 'reader' && (
Select Passage:
{ setBookCode(e.target.value); setChapter(1); setVerse(1); }} style={{ padding: '7px 10px', borderRadius: 5, border: '1px solid #C8BFA8', fontSize: 14, fontFamily: 'Georgia, serif' }}>
{BOOKS.map(b => {b.name})}
Ch: <input type="number" min={1} max={currentBookObj.chapters} value={chapter} onChange={e => setChapter(Math.max(1, Number(e.target.value)))} style={{ width: 54, padding: '6px 8px', borderRadius: 5, border: '1px solid #C8BFA8' }} />
Vs: <input type="number" min={1} max={176} value={verse} onChange={e => setVerse(Math.max(1, Number(e.target.value)))} style={{ width: 54, padding: '6px 8px', borderRadius: 5, border: '1px solid #C8BFA8' }} />
{[{ label: 'Ephesians 2:8', b: 'EPH', c: 2, v: 8 }, { label: 'Romans 3:22', b: 'ROM', c: 3, v: 22 }, { label: 'Proverbs 1:7', b: 'PROV', c: 1, v: 7 }, { label: 'Genesis 2:2', b: 'GEN', c: 2, v: 2 }, { label: '1 Peter 1:1', b: '1PE', c: 1, v: 1 }].map(p => (
{ setBookCode(p.b); setChapter(p.c); setVerse(p.v); }} style={{ padding: '4px 10px', borderRadius: 14, border: '1px solid #C5A059', background: bookCode === p.b && chapter === p.c && verse === p.v ? '#FDF5DF' : '#FAF8F2', fontSize: 12, cursor: 'pointer', fontFamily: 'sans-serif' }}>{p.label}
))}
{loadingVerse && <div style={{ padding: 12, fontFamily: 'sans-serif', fontSize: 13, color: '#8A6205' }}>Loading parallel English, Greek & Hebrew texts...
}
{verseError && <div style={{ padding: 12, color: '#7A2E2E', fontFamily: 'sans-serif', fontSize: 13 }}>Error: {verseError}
}
  {parallelData?.verse && (
1. English (WEB) • Tap a Word
{parallelData.englishTokens?.map(et => {
const active = et.linkedToken && selectedWord?.strongs_id === et.linkedToken.strongs_id;
return <span key={et.id} onClick={() => et.linkedToken && setSelectedWord(et.linkedToken)} style={{ padding: '2px 6px', borderRadius: 4, cursor: et.linkedToken ? 'pointer' : 'default', background: active ? '#F5D36C' : et.linkedToken ? '#F4ECE0' : 'transparent', borderBottom: et.linkedToken ? '2px solid #B8860B' : 'none', fontWeight: active ? 'bold' : 'normal' }}>{et.word};
})}
2. Greek ({parallelData.verse.testament === 'OT' ? 'Septuagint LXX' : 'Koine NT'}) • Tap a Word
{parallelData.greekTokens?.length > 0 ? parallelData.greekTokens.map(gt => {
const active = selectedWord?.id === gt.id || selectedWord?.strongs_id === gt.strongs_id;
return <span key={gt.id} onClick={() => setSelectedWord(gt)} style={{ padding: '2px 7px', borderRadius: 4, cursor: 'pointer', background: active ? '#F5D36C' : '#F2F4F7', borderBottom: '2px solid #1E2D3D', fontWeight: active ? 'bold' : 'normal' }}>{gt.word};
}) : <span style={{ fontSize: 15, color: '#5C584F' }}>{parallelData.verse.greek_text}}
3. Hebrew ({parallelData.verse.testament === 'OT' ? 'Original WLC' : 'Hebrew NT'}) • Tap a Word
{parallelData.hebrewTokens?.length > 0 ? parallelData.hebrewTokens.map(ht => {
const active = selectedWord?.id === ht.id || selectedWord?.strongs_id === ht.strongs_id;
return <span key={ht.id} onClick={() => setSelectedWord(ht)} style={{ padding: '2px 7px', borderRadius: 4, cursor: 'pointer', background: active ? '#F5D36C' : '#EEF5F5', borderBottom: '2px solid #1F6E6E', fontWeight: active ? 'bold' : 'normal' }}>{ht.word};
}) : <span style={{ fontSize: 15, color: '#5C584F', direction: 'ltr' }}>{parallelData.verse.hebrew_text}}
)}
{selectedWord && (
BIBLICAL UNDERSTANDING & ALL ENGLISH TRANSLATIONS OF
{selectedWord.lemma} ({selectedWord.transliteration}) • {selectedWord.strongs_id}
{selectedWord.strongs_id && !selectedWord.strongs_id.endsWith('UNLINKED') && (
openWordConcordance(selectedWord)} style={{ padding: '6px 14px', borderRadius: 16, border: '1px solid #1F6E6E', background: '#EEF5F5', color: '#1F6E6E', fontFamily: 'sans-serif', fontSize: 12, fontWeight: 'bold', cursor: 'pointer' }}>See All Verses Across All 66 Books →
)}
{leftGlosses.map((g, i) => (
{getLeftArrowSymbol(i, leftGlosses.length)}
))}
{(selectedWord.language || 'ROOT').toUpperCase()} • {selectedWord.strongs_id}
{selectedWord.lemma}
{selectedWord.transliteration}
{selectedWord.relational_direction}
{bottomGloss && (
↓
)}
{rightGlosses.map((g, i) => (
{getRightArrowSymbol(i, rightGlosses.length)}
))}
True Meaning & Relational Action ({selectedWord.relational_direction})
{selectedWord.core_meaning}
{selectedWord.extended_definition}
Original Greek & Hebrew Root Connection
{selectedWord.language} ({selectedWord.strongs_id})
{selectedWord.lemma}
{selectedWord.transliteration}
↔
{selectedWord.bridge_lemma ? Linked Root (${selectedWord.bridge_id || ''}) : 'Covenant Counterpart'}
{selectedWord.bridge_lemma || '—'}
{selectedWord.bridge_transliteration || 'Tap related verse to bridge'}
)}  
)}{view === 'lexicon' && (
Tyndale House Cambridge (STEPBible) Scholarly Lexicon Sync
{upgradeStatus || 'Sync & verify clean scholarly glosses across all 14,298 Greek & Hebrew entries.'}
{isUpgrading ? 'Syncing Lexicon...' : 'Upgrade / Sync STEPBible'}
ORIGINAL LANGUAGE RESOURCES
{lexLang === 'Greek' ? 'Old & New Testament Greek Lexical Dictionary' : 'Old Testament Hebrew Lexical Dictionary'}
{lexSearch ? Search results for "${lexSearch}" : Browse by Letter: '${selectedLetter}'}
{ setLexLang('Greek'); setSelectedLetter('α'); setLexSearch(''); }} style={{ padding: '8px 16px', borderRadius: 6, border: '1px solid #C5A059', background: lexLang === 'Greek' ? '#D9A72E' : '#FAF8F2', color: '#1E2D3D', fontWeight: 'bold', cursor: 'pointer', fontFamily: 'sans-serif' }}>Greek Alphabet (α–ω)
{ setLexLang('Hebrew'); setSelectedLetter('א'); setLexSearch(''); }} style={{ padding: '8px 16px', borderRadius: 6, border: '1px solid #C5A059', background: lexLang === 'Hebrew' ? '#D9A72E' : '#FAF8F2', color: '#1E2D3D', fontWeight: 'bold', cursor: 'pointer', fontFamily: 'sans-serif' }}>Hebrew Alphabet (א–ת)
setLexSearch(e.target.value)} placeholder={Search this ${lexLang} lexicon: Enter a word, transliteration, or Strong's number (e.g., G4102, H7673)...} style={{ flex: 1, padding: '10px 14px', borderRadius: 6, border: '1px solid #C8BFA8', fontSize: 15 }} />
{lexSearch && <button onClick={() => setLexSearch('')} style={{ padding: '10px 16px', background: '#D9A72E', border: 'none', borderRadius: 6, fontWeight: 'bold', cursor: 'pointer' }}>Clear}
—— Choose a {lexLang} letter to browse ——
{(lexLang === 'Greek' ? GREEK_ALPHABET : HEBREW_ALPHABET).map(char => {
const isActive = !lexSearch && selectedLetter === char;
return <button key={char} onClick={() => { setLexSearch(''); setSelectedLetter(char); }} style={{ width: 40, height: 40, borderRadius: 6, border: isActive ? '2px solid #B8860B' : '1px solid transparent', background: isActive ? '#E2AF34' : 'transparent', color: '#1E2D3D', fontSize: 22, fontFamily: 'Georgia, serif', cursor: 'pointer', fontWeight: isActive ? 'bold' : 'normal' }}>{char};
})}
{renderPaginationBar()}
{lexEntries.map(entry => (
openWordConcordance(entry)} style={{ background: '#FFF', border: '1px solid #D8CFC0', borderRadius: 6, padding: 16, cursor: 'pointer', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
STRONG'S
{entry.strongs_num}
{entry.lemma}
{' '}
{entry.transliteration}
{entry.relational_direction}
{entry.core_meaning}
{entry.extended_definition}
WEB
{' '}
{entry.gloss_fanout?.length > 0 ? entry.gloss_fanout.map((g, i) => <span key={i} style={{ marginRight: 8 }}>{g.english_gloss} <span style={{ color: '#8A6205' }}>×{g.occurrence_count}) : {entry.core_meaning.split(',') [0]}}
All 66 Books & Versions →
))}
{totalPages > 1 && renderPaginationBar()}
)}
{view === 'concordance' && concordanceEntry && (
setView('lexicon')} style={{ padding: '8px 14px', borderRadius: 6, border: '1px solid #C5A059', background: '#FFF', color: '#1E2D3D', fontWeight: 'bold', cursor: 'pointer', fontFamily: 'sans-serif', fontSize: 13 }}>← Back to Alphabetical Lexicon
Showing every occurrence across all 66 books in English, Greek & Hebrew
{concordanceEntry.language} LEXICON • {concordanceEntry.strongs_id} • {concordanceEntry.relational_direction}
{concordanceEntry.lemma} <small style={{ fontSize: 17, fontStyle: 'italic', color: '#4A5560', fontWeight: 'normal' }}>({concordanceEntry.transliteration})
{concordanceEntry.core_meaning}
{concordanceEntry.extended_definition}
Total Scripture Verses
{loadingConcordance ? '...' : (concordanceData?.totalOccurrences ?? 0)}
{concordanceData?.bookBreakdown?.length > 0 && (
Books Where This Word Appears ({concordanceData.bookBreakdown.length} Books):
{concordanceData.bookBreakdown.map(b => <span key={b.book} style={{ background: '#FFF', border: '1px solid #D8CFC0', borderRadius: 12, padding: '3px 10px', fontSize: 12, fontFamily: 'sans-serif' }}>{b.book} ({b.count}×))}
)}
{loadingConcordance && <div style={{ padding: 20, textAlign: 'center', fontFamily: 'sans-serif', fontSize: 14, color: '#8A6205' }}>Searching all 66 books and loading English (WEB + KJV), Greek & Hebrew versions...
}
  {!loadingConcordance && concordanceData?.verses && (
Showing Page {concordanceData.page} of {concordanceData.totalPages} ({concordanceData.totalOccurrences} verses)
{concordanceData.totalPages > 1 && (
setConcordancePage(p => Math.max(1, p - 1))} style={{ padding: '5px 12px', borderRadius: 4, border: '1px solid #C8BFA8', background: '#FFF', cursor: concordancePage === 1 ? 'not-allowed' : 'pointer' }}>← Prev Verses
= concordanceData.totalPages} onClick={() => setConcordancePage(p => Math.min(concordanceData.totalPages, p + 1))} style={{ padding: '5px 12px', borderRadius: 4, border: '1px solid #C8BFA8', background: '#FFF', cursor: concordancePage >= concordanceData.totalPages ? 'not-allowed' : 'pointer' }}>Next Verses →
)}
{concordanceData.verses.map((v, idx) => (
{v.reference}
jumpToThreeColumnVerse(v.book_code, v.chapter, v.verse)} style={{ padding: '5px 12px', borderRadius: 4, border: '1px solid #1E2D3D', background: '#FAF8F2', color: '#1E2D3D', fontFamily: 'sans-serif', fontSize: 12, fontWeight: 'bold', cursor: 'pointer' }}>Inspect Verse in 3-Column Web →
English (WEB)
{v.web_text || v.kjv_text}
English (KJV)
{v.kjv_text}
Greek ({v.testament === 'OT' ? 'Septuagint LXX' : 'Koine NT'})
{v.greek_text || '—'}
Hebrew ({v.testament === 'OT' ? 'Original WLC' : 'Hebrew NT'})
{v.hebrew_text || '—'}
))}
  )}
</div>
)}
);
}
