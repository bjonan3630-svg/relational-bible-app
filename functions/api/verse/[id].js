import { neon } from '@neondatabase/serverless';

export async function onRequestGet({ params, env }) {
  const verseId = params.id;
  const sql = neon(env.DATABASE_URL);

  try {
    const verses = await sql`SELECT * FROM verses WHERE verse_id = ${verseId}`;
    if (!verses.length) {
      return new Response(JSON.stringify({ error: 'Verse not found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const tokens = await sql`
      SELECT
        wt.*,
        lr.language,
        lr.lemma,
        lr.transliteration,
        lr.core_meaning,
        lr.extended_definition,
        lr.relational_direction,
        lr.lxx_bridge_id,
        bridge.lemma AS bridge_lemma,
        bridge.transliteration AS bridge_transliteration,
        bridge.core_meaning AS bridge_meaning
      FROM word_tokens wt
      LEFT JOIN lexicon_roots lr ON wt.strongs_id = lr.strongs_id
      LEFT JOIN lexicon_roots bridge ON lr.lxx_bridge_id = bridge.strongs_id
      WHERE wt.verse_id = ${verseId}
      ORDER BY wt.position ASC
    `;

    const strongsIds = [...new Set(tokens.map(t => t.strongs_id).filter(Boolean))];
    let glosses = [];
    if (strongsIds.length > 0) {
      glosses = await sql`
        SELECT * FROM gloss_fanout
        WHERE strongs_id = ANY(${strongsIds})
        ORDER BY occurrence_count DESC
      `;
    }

    const enrichedTokens = tokens.map(token => ({
      ...token,
      gloss_fanout: glosses.filter(g => g.strongs_id === token.strongs_id)
    }));

    return new Response(JSON.stringify({ verse: verses[0], tokens: enrichedTokens }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
