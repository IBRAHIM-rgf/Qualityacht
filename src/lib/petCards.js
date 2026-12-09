// src/lib/petCards.js — Photos et textes des cartes « Onboard Companions »
// (pages Pet-Friendly, client 2026-12-09). Une ligne par race : photo reelle et floue
// (adresses Vercel Blob, ou petite image floue en data URL), textes du dos corriges
// dans l'admin. Module serveur uniquement.
import 'server-only';
import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL);
let schemaReady = null;

async function ensureSchema() {
  if (!schemaReady) {
    schemaReady = sql`
      CREATE TABLE IF NOT EXISTS pet_cards (
        breed TEXT PRIMARY KEY,
        real_url TEXT,
        blur_url TEXT,
        weight TEXT,
        coat TEXT,
        height TEXT,
        updated_at TIMESTAMPTZ DEFAULT NOW()
      )
    `.catch((e) => { schemaReady = null; throw e; });
  }
  return schemaReady;
}

/** { [breed]: { real, blur, weight, coat, height } } */
export async function getPetCards() {
  await ensureSchema();
  const rows = await sql`SELECT breed, real_url, blur_url, weight, coat, height FROM pet_cards`;
  const out = {};
  for (const r of rows) {
    out[r.breed] = { real: r.real_url || null, blur: r.blur_url || null, weight: r.weight || null, coat: r.coat || null, height: r.height || null };
  }
  return out;
}

/** Enregistre plusieurs races ; une valeur null efface le champ. */
export async function savePetCards(cards) {
  await ensureSchema();
  for (const [breed, c] of Object.entries(cards)) {
    await sql`
      INSERT INTO pet_cards (breed, real_url, blur_url, weight, coat, height, updated_at)
      VALUES (${breed}, ${c.real ?? null}, ${c.blur ?? null}, ${c.weight ?? null}, ${c.coat ?? null}, ${c.height ?? null}, NOW())
      ON CONFLICT (breed) DO UPDATE SET
        real_url = EXCLUDED.real_url, blur_url = EXCLUDED.blur_url,
        weight = EXCLUDED.weight, coat = EXCLUDED.coat, height = EXCLUDED.height,
        updated_at = NOW()
    `;
  }
}
