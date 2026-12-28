import { neon } from '@neondatabase/serverless';

const BOOKS = [
  { id: 1, code: 'GEN', name: 'Genesis', test: 'OT' },
  { id: 2, code: 'EXO', name: 'Exodus', test: 'OT' },
  { id: 3, code: 'LEV', name: 'Leviticus', test: 'OT' },
  { id: 4, code: 'NUM', name: 'Numbers', test: 'OT' },
  { id: 5, code: 'DEU', name: 'Deuteronomy', test: 'OT' },
  { id: 6, code: 'JOS', name: 'Joshua', test: 'OT' },
  { id: 7, code: 'JDG', name: 'Judges', test: 'OT' },
  { id: 8, code: 'RUT', name: 'Ruth', test: 'OT' },
  { id: 9, code: '1SA', name: '1 Samuel', test: 'OT' },
  { id: 10, code: '2SA', name: '2 Samuel', test: 'OT' },
  { id: 11, code: '1KI', name: '1 Kings', test: 'OT' },
  { id: 12, code: '2KI', name: '2 Kings', test: 'OT' },
  { id: 13, code: '1CH', name: '1 Chronicles', test: 'OT' },
  { id: 14, code: '2CH', name: '2 Chronicles', test: 'OT' },
  { id: 15, code: 'EZR', name: 'Ezra', test: 'OT' },
  { id: 16, code: 'NEH', name: 'Nehemiah', test: 'OT' },
  { id: 17, code: 'EST', name: 'Esther', test: 'OT' },
  { id: 18, code: 'JOB', name: 'Job', test: 'OT' },
  { id: 19, code: 'PSA', name: 'Psalms', test: 'OT' },
  { id: 20, code: 'PROV', name: 'Proverbs', test: 'OT' },
  { id: 21, code: 'ECC', name: 'Ecclesiastes', test: 'OT' },
  { id: 22, code: 'SNG', name: 'Song of Solomon', test: 'OT' },
  { id: 23, code: 'ISA', name: 'Isaiah', test: 'OT' },
  { id: 24, code: 'JER', name: 'Jeremiah', test: 'OT' },
  { id: 25, code: 'LAM', name: 'Lamentations', test: 'OT' },
  { id: 26, code: 'EZK', name: 'Ezekiel', test: 'OT' },
  { id: 27, code: 'DAN', name: 'Daniel', test: 'OT' },
  { id: 28, code: 'HOS', name: 'Hosea', test: 'OT' },
  { id: 29, code: 'JOL', name: 'Joel', test: 'OT' },
  { id: 30, code: 'AMO', name: 'Amos', test: 'OT' },
  { id: 31, code: 'OBA', name: 'Obadiah', test: 'OT' },
  { id: 32, code: 'JON', name: 'Jonah', test: 'OT' },
  { id: 33, code: 'MIC', name: 'Micah', test: 'OT' },
  { id: 34, code: 'NAM', name: 'Nahum', test: 'OT' },
  { id: 35, code: 'HAB', name: 'Habakkuk', test: 'OT' },
  { id: 36, code: 'ZEP', name: 'Zephaniah', test: 'OT' },
  { id: 37, code: 'HAG', name: 'Haggai', test: 'OT' },
  { id: 38, code: 'ZEC', name: 'Zechariah', test: 'OT' },
  { id: 39, code: 'MAL', name: 'Malachi', test: 'OT' },
  { id: 40, code: 'MAT', name: 'Matthew', test: 'NT' },
  { id: 41, code: 'MRK', name: 'Mark', test: 'NT' },
  { id: 42, code: 'LUK', name: 'Luke', test: 'NT' },
  { id: 43, code: 'JHN', name: 'John', test: 'NT' },
  { id: 44, code: 'ACT', name: 'Acts', test: 'NT' },
  { id: 45, code: 'ROM', name: 'Romans', test: 'NT' },
  { id: 46, code: '1CO', name: '1 Corinthians', test: 'NT' },
  { id: 47, code: '2CO', name: '2 Corinthians', test: 'NT' },
  { id: 48, code: 'GAL', name: 'Galatians', test: 'NT' },
  { id: 49, code: 'EPH', name: 'Ephesians', test: 'NT' },
  { id: 50, code: 'PHP', name: 'Philippians', test: 'NT' },
  { id: 51, code: 'COL', name: 'Colossians', test: 'NT' },
  { id: 52, code: '1TH', name: '1 Thessalonians', test: 'NT' },
  { id: 53, code: '2TH', name: '2 Thessalonians', test: 'NT' },
  { id: 54, code: '1TI', name: '1 Timothy', test: 'NT' },
  { id: 55, code: '2TI', name: '2 Timothy', test: 'NT' },
  { id: 56, code: 'TIT', name: 'Titus', test: 'NT' },
  { id: 57, code: 'PHM', name: 'Philemon', test: 'NT' },
  { id: 58, code: 'HEB', name: 'Hebrews', test: 'NT' },
  { id: 59, code: 'JAS', name: 'James', test: 'NT' },
  { id: 60, code: '1PE', name: '1 Peter', test: 'NT' },
  { id: 61, code: '2PE', name: '2 Peter', test: 'NT' },
  { id: 62, code: '1JN', name: '1 John', test: 'NT' },
  { id: 63, code: '2JN', name: '2 John', test: 'NT' },
  { id: 64, code: '3JN', name: '3 John', test: 'NT' },
  { id: 65, code: 'JUD', name: 'Jude', test: 'NT' },
  { id: 66, code: 'REV', name: 'Revelation', test: 'NT' }
];

function resolveReference(raw) {
  const clean = decodeURIComponent(raw || '').trim();
  const match = clean.match(/^([1-3]?\s*[a-zA-Z]+)\s+(\d+)[:.\s]+(\d+)$/);
  if (!match) return null;
  const queryBook = match[1].toLowerCase().replace(/\s+/g, '');
  const book = BOOKS.find(b =>
    b.name.toLowerCase().replace(/\s+/g, '').startsWith(queryBook) ||
    b.code.toLowerCase() === queryBook
  );
  if (!book) return null;
  const chapter = parseInt(match[2], 10);
  const verse = parseInt(match[3], 10);
  return { book, chapter, verse, verseId: `${book.code}-${chapter}-${verse}` };
}

function stripHtml(text) {
  return (text || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

async function fetchBollsVerse(translation, bookId, chapter, verseNum) {
  try {
    const u = new URL('https://bolls.life');
    u.pathname = '/get-text/' + translation + '/' + bookId + '/' + chapter + '/';
    const res = await fetch(u.toString());
    if (!res.ok) return '';
    const arr = await res.json();
    const found = Array.isArray(arr) ? arr.find(v => Number(v.verse) === Number(verseNum)) : null;
    return found ? stripHtml(found.text) : '';
  } catch {
    return '';
  }
}

// Fetch live Strong's dictionary entry from Bolls.life if not in Neon yet
async function fetchStrongsEntry(strongsId) {
  try {
    const u = new URL('https://bolls.life');
    u.pathname = '/dictionary-definition/BDBT/' + strongsId + '/';
    const res = await fetch(u.toString());
    if (!res.ok) return null;
    const data = await res.json();
    const item = Array.isArray(data) ? data[0] : data;
    if (!item || !item.definition) return null;
    const cleanDef = stripHtml(item.definition);
    const shortGlosses = (item.short_definition || cleanDef.split('.')[0] || '')
      .split(/[,;]/)
      .map(s => s.trim())
      .filter(s => s.length >= 2 && s.length <= 35)
      .slice(0, 5);

    return {
      strongs_id: strongsId,
      language: strongsId.startsWith('H') ? 'Hebrew' : 'Greek',
      lemma: item.lexeme || strongsId,
      transliteration: item.transliteration || strongsId,
      core_meaning: shortGlosses.join(', ') || cleanDef.slice(0, 90),
      extended_definition: cleanDef.slice(0, 380),
      relational_direction: 'Contextual',
      glosses: shortGlosses
    };
  } catch {
    return null;
  }
}

// Separate Greek/Hebrew word from trailing Strong's digits (e.g., "χάριτί5485" -> { word: "χάριτί", strongsId: "G5485" })
function parseTaggedToken(rawToken, defaultPrefix) {
  const match = rawToken.match(/^([^\d.,;·:?!()«»"]+)(\d+)([.,;·:?!()«»"]*)$/);
  if (match) {
    return {
      word: match[1] + (match[3] || ''),
      cleanWord: match[1],
      strongsId: `${defaultPrefix}${match[2]}`
    };
  }
  const clean = rawToken.replace(/\d+/g, '').trim();
  return { word: clean, cleanWord: clean.replace(/[.,;·:?!()«»"]/g, ''), strongsId: null };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/lookup') {
      const rawRef = url.searchParams.get('ref') || 'Romans 3:22';
      const parsed = resolveReference(rawRef);

      if (!parsed) {
        return new Response(JSON.stringify({ error: `Could not parse reference "${rawRef}". Try e.g. "Ephesians 2:8" or "Proverbs 1:7".` }), {
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        });
      }

      const { book, chapter, verse, verseId } = parsed;

      try {
        const sql = env.DATABASE_URL ? neon(env.DATABASE_URL) : null;

        // Fetch English, Original Hebrew/Greek, and Greek Septuagint/TR (with Strong's tags)
        const [englishText, rawOriginal, taggedGreekText] = await Promise.all([
          fetchBollsVerse('WEB', book.id, chapter, verse),
          fetchBollsVerse(book.test === 'OT' ? 'WLC' : 'TISCH', book.id, chapter, verse),
          book.test === 'OT'
            ? fetchBollsVerse('LXX', book.id, chapter, verse)
            : fetchBollsVerse('TR', book.id, chapter, verse)
        ]);

        const cleanOriginalDisplay = stripHtml((rawOriginal || taggedGreekText).replace(/\d+/g, ''));
        if (!englishText && !cleanOriginalDisplay) {
          return new Response(JSON.stringify({ error: `Verse ${book.name} ${chapter}:${verse} not found.` }), {
            status: 404,
            headers: { 'Content-Type': 'application/json' }
          });
        }

        // Parse tagged Greek tokens (extracting embedded Strong's IDs like G5485, G4102)
        const greekSource = taggedGreekText || rawOriginal || '';
        const parsedGreekTokens = greekSource
          .split(/\s+/)
          .filter(Boolean)
          .map(t => parseTaggedToken(t, 'G'))
          .filter(t => t.word.length > 0);

        const englishWords = englishText.split(/\s+/).filter(Boolean);

        // Load Neon lexicon roots & glosses
        let dbRoots = [];
        let dbGlosses = [];
        if (sql) {
          dbRoots = await sql`
            SELECT lr.*, bridge.lemma AS bridge_lemma, bridge.transliteration AS bridge_transliteration, bridge.core_meaning AS bridge_meaning
            FROM lexicon_roots lr
            LEFT JOIN lexicon_roots bridge ON lr.lxx_bridge_id = bridge.strongs_id
          `;
          dbGlosses = await sql`SELECT * FROM gloss_fanout ORDER BY occurrence_count DESC`;
        }

        // Auto-enrich any Strong's IDs in this verse that aren't in Neon yet
        const uniqueStrongs = [...new Set(parsedGreekTokens.map(t => t.strongsId).filter(Boolean))];
        for (const sId of uniqueStrongs) {
          if (!dbRoots.some(r => r.strongs_id === sId)) {
            const fetched = await fetchStrongsEntry(sId);
            if (fetched) {
              const newRoot = {
                strongs_id: fetched.strongs_id,
                language: fetched.language,
                lemma: fetched.lemma,
                transliteration: fetched.transliteration,
                core_meaning: fetched.core_meaning,
                extended_definition: fetched.extended_definition,
                relational_direction: fetched.relational_direction,
                lxx_bridge_id: null
              };
              dbRoots.push(newRoot);

              if (sql) {
                await sql`
                  INSERT INTO lexicon_roots (strongs_id, language, lemma, transliteration, core_meaning, extended_definition, relational_direction, lxx_bridge_id)
                  VALUES (${newRoot.strongs_id}, ${newRoot.language}, ${newRoot.lemma}, ${newRoot.transliteration}, ${newRoot.core_meaning}, ${newRoot.extended_definition}, ${newRoot.relational_direction}, NULL)
                  ON CONFLICT (strongs_id) DO NOTHING
                `;
                for (const gText of fetched.glosses) {
                  const glossRow = { strongs_id: sId, english_gloss: gText, occurrence_count: 1, usage_note: `Lexical translation range for ${fetched.lemma}` };
                  dbGlosses.push(glossRow);
                  await sql`
                    INSERT INTO gloss_fanout (strongs_id, english_gloss, occurrence_count, usage_note)
                    VALUES (${sId}, ${gText}, 1, ${glossRow.usage_note})
                  `;
                }
              }
            }
          }
        }

        // Align each Greek token to its true English counterpart by matching glosses (not naive index i)
        const usedEnglishIndices = new Set();
        const tokens = parsedGreekTokens.map((gTok, idx) => {
          const root = gTok.strongsId ? dbRoots.find(r => r.strongs_id === gTok.strongsId) : null;
          const rootGlosses = gTok.strongsId ? dbGlosses.filter(g => g.strongs_id === gTok.strongsId) : [];

          // Find matching English word in the verse by checking glosses & core meaning
          let matchedEngIdx = -1;
          const candidateTerms = [
            ...rootGlosses.map(g => g.english_gloss.toLowerCase()),
            ...(root?.core_meaning || '').toLowerCase().split(/[,;]/).map(s => s.trim())
          ].filter(s => s.length >= 2);

          for (let eIdx = 0; eIdx < englishWords.length; eIdx++) {
            if (usedEnglishIndices.has(eIdx)) continue;
            const cleanE = englishWords[eIdx].replace(/[^a-zA-Z]/g, '').toLowerCase();
            if (!cleanE) continue;
            if (candidateTerms.some(term => term === cleanE || (cleanE.length >= 4 && term.startsWith(cleanE.slice(0, 4))))) {
              matchedEngIdx = eIdx;
              usedEnglishIndices.add(eIdx);
              break;
            }
          }

          const alignedEnglish = matchedEngIdx >= 0
            ? englishWords[matchedEngIdx]
            : (rootGlosses[0]?.english_gloss || root?.core_meaning?.split(',')[0] || gTok.word);

          return {
            id: idx + 1,
            position: idx + 1,
            english_word: alignedEnglish,
            original_word: gTok.word,
            strongs_id: gTok.strongsId || (book.test === 'OT' ? 'LXX-GRK' : 'NT-GRK'),
            language: 'Greek',
            lemma: root ? root.lemma : gTok.cleanWord,
            transliteration: root ? root.transliteration : (book.test === 'OT' ? 'Septuagint (LXX)' : 'Koine Greek'),
            core_meaning: root ? root.core_meaning : `Greek token "${gTok.word}"`,
            extended_definition: root
              ? root.extended_definition
              : `Greek word "${gTok.word}" in ${book.name} ${chapter}:${verse}.`,
            relational_direction: root ? root.relational_direction : 'Contextual',
            grammar_label: root ? `${root.language} Root (${gTok.strongsId})` : 'Greek Form',
            plain_grammar_note: root
              ? `Strong's ${gTok.strongsId} (${root.transliteration}): ${root.core_meaning}`
              : `Greek form "${gTok.word}" in ${book.name} ${chapter}:${verse}.`,
            lxx_bridge_id: root?.lxx_bridge_id || null,
            bridge_lemma: root?.bridge_lemma || null,
            bridge_transliteration: root?.bridge_transliteration || null,
            bridge_meaning: root?.bridge_meaning || null,
            gloss_fanout: rootGlosses
          };
        });

        // Build English highlighter tokens linked to their exact Greek token ID
        const englishTokens = englishWords.map((eWord, eIdx) => {
          const cleanE = eWord.replace(/[^a-zA-Z]/g, '').toLowerCase();
          const linkedGreek = tokens.find(t =>
            t.english_word.replace(/[^a-zA-Z]/g, '').toLowerCase() === cleanE ||
            t.gloss_fanout?.some(g => cleanE.length >= 3 && g.english_gloss.toLowerCase().includes(cleanE))
          );
          return {
            eIdx,
            word: eWord,
            linkedToken: linkedGreek || tokens[Math.min(eIdx, tokens.length - 1)] || null
          };
        });

        // Save verse & aligned tokens to Neon PostgreSQL
        if (sql) {
          await sql`
            INSERT INTO verses (verse_id, book, chapter, verse, english_text, original_text)
            VALUES (${verseId}, ${book.name}, ${chapter}, ${verse}, ${englishText}, ${cleanOriginalDisplay})
            ON CONFLICT (verse_id) DO UPDATE SET
              english_text = EXCLUDED.english_text,
              original_text = EXCLUDED.original_text
          `;
          await sql`DELETE FROM word_tokens WHERE verse_id = ${verseId}`;
          for (const t of tokens) {
            const validStrongs = dbRoots.some(r => r.strongs_id === t.strongs_id) ? t.strongs_id : null;
            await sql`
              INSERT INTO word_tokens (verse_id, position, english_word, original_word, grammar_label, plain_grammar_note, strongs_id)
              VALUES (${verseId}, ${t.position}, ${t.english_word}, ${t.original_word}, ${t.grammar_label}, ${t.plain_grammar_note}, ${validStrongs})
            `;
          }
        }

        return new Response(JSON.stringify({
          source: 'Live Neon PostgreSQL + Strongs Alignment',
          verse: {
            verse_id: verseId,
            book: book.name,
            chapter,
            verse,
            english_text: englishText,
            original_text: cleanOriginalDisplay
          },
          tokens,
          englishTokens
        }), { headers: { 'Content-Type': 'application/json' } });
      } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), {
          status: 500,
          headers: { 'Content-Type': 'application/json' }
        });
      }
    }

    return env.ASSETS.fetch(request);
  }
};
