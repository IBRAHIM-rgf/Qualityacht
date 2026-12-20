// src/lib/db.js - Client Neon (Vercel Postgres) v2

import { neon } from '@neondatabase/serverless';
import { revalidateTag } from 'next/cache';
import { customPricingToAnkor, applyCustomPricingToYacht, normalizeDayCharter } from './customPricing';
import { normalizeCharterPrices } from './charterPrices';
import { applyOverridesToDetail, normalizeOverrides } from './yachtOverrides';

// Les listes publiques de yachts sont mises en cache 1 h (lib/yachts.js, tag
// 'yachts-visible'). Toute ecriture sur la selection invalide ce cache pour que
// les changements faits dans l'admin soient visibles immediatement.
// Correctif 2026-11-04 (prix ATLANTIC reste ancien dans la liste) : l'invalidation est
// refaite APRES l'ecriture en base. Sinon une page ouverte pendant l'ecriture remettait
// l'ancienne valeur en cache pour 1 h.
function invalidateYachtsCache() {
  try { revalidateTag('yachts-visible'); } catch (e) { /* hors contexte requete : ignore */ }
}

// Connexion Neon (variable auto-injectée par Vercel)
const sql = neon(process.env.DATABASE_URL);

/**
 * Récupère toutes les sélections de yachts
 */
export async function getYachtSelections() {
  try {
    const rows = await sql`
      SELECT * FROM yacht_selections
      ORDER BY display_order ASC, created_at DESC
    `;
    return rows;
  } catch (error) {
    console.error('Erreur getYachtSelections:', error);
    return [];
  }
}

/**
 * Récupère les IDs des yachts visibles
 */
export async function getVisibleYachtIds() {
  try {
    const rows = await sql`
      SELECT yacht_id, display_order FROM yacht_selections
      WHERE is_visible = true
      ORDER BY display_order ASC
    `;
    return rows.map(r => r.yacht_id);
  } catch (error) {
    console.error('Erreur getVisibleYachtIds:', error);
    return [];
  }
}

/**
 * Récupère les IDs des yachts mis en avant (featured)
 */
export async function getFeaturedYachtIds() {
  try {
    const rows = await sql`
      SELECT yacht_id FROM yacht_selections
      WHERE is_featured = true AND is_visible = true
    `;
    return rows.map(r => r.yacht_id);
  } catch (error) {
    console.error('Erreur getFeaturedYachtIds:', error);
    return [];
  }
}

/**
 * Récupère une sélection par yacht_id
 */
export async function getYachtSelectionById(yacht_id) {
  try {
    const rows = await sql`
      SELECT * FROM yacht_selections
      WHERE yacht_id = ${yacht_id}
      LIMIT 1
    `;
    return rows[0] || null;
  } catch (error) {
    console.error('Erreur getYachtSelectionById:', error);
    return null;
  }
}

/**
 * Ajoute un yacht à la sélection avec ses données Ankor en cache
 */
export async function addYachtToSelection(data) {
  invalidateYachtsCache();
  const {
    yacht_id,
    yacht_name,
    cached_data = null,
    light_data = null,
    ankor_region = null,
    region = null,
    sub_region = null,
    regions = null,
    sub_regions = null,
    pets_allowed = false,
    groups_allowed = false,
    water_toys = false,
    extra_info = null,
  } = data;
  // Listes multi : si non fournies, derivees de la valeur unique.
  const regionsList = Array.isArray(regions) ? regions : (region ? [region] : []);
  const subRegionsList = Array.isArray(sub_regions) ? sub_regions : (sub_region ? [sub_region] : []);
  const primaryRegion = region || regionsList[0] || null;
  const primarySubRegion = sub_region || subRegionsList[0] || null;

  try {
    const countResult = await sql`SELECT COUNT(*) as count FROM yacht_selections`;
    const nextOrder = parseInt(countResult[0].count) || 0;

    const rows = await sql`
      INSERT INTO yacht_selections (
        yacht_id, yacht_name, is_visible, is_featured, display_order,
        cached_data, light_data, cached_at, ankor_region,
        region, sub_region, regions, sub_regions, pets_allowed, groups_allowed, water_toys, extra_info
      )
      VALUES (
        ${yacht_id}, ${yacht_name}, true, false, ${nextOrder},
        ${cached_data ? JSON.stringify(cached_data) : null},
        ${light_data ? JSON.stringify(light_data) : null},
        NOW(), ${ankor_region},
        ${primaryRegion}, ${primarySubRegion}, ${JSON.stringify(regionsList)}::jsonb, ${JSON.stringify(subRegionsList)}::jsonb,
        ${pets_allowed}, ${groups_allowed}, ${water_toys}, ${extra_info}
      )
      ON CONFLICT (yacht_id) DO NOTHING
      RETURNING *
    `;
    invalidateYachtsCache(); // apres l'ecriture (correctif 2026-11-04)
    return rows[0] || null;
  } catch (error) {
    console.error('Erreur addYachtToSelection:', error);
    throw error;
  }
}

/**
 * Met à jour les infos enrichies d'un yacht
 */
export async function updateYachtEnrichedData(yacht_id, data) {
  invalidateYachtsCache();
  const {
    custom_title = null,
    custom_description = null,
    custom_price = null,
    custom_highlights = null,
    internal_notes = null,
    contact_info = null,
    commission_rate = null,
    category = null,
    categories = null,
    handicaps = null,
    tags = null,
    region = null,
    sub_region = null,
    regions = null,
    sub_regions = null,
    pets_allowed = null,
    groups_allowed = null,
    water_toys = null,
    extra_info = null,
    custom_pricing = null,
    day_charter = null,
    charter_model = null,
    overrides = null,
    admin_extra = null,
  } = data;
  // Admin uniquement (client 2026-11-01) : objet complet a chaque sauvegarde.
  const hasAdminExtra = admin_extra && typeof admin_extra === 'object' && !Array.isArray(admin_extra);
  // Fiche bateau modifiee dans l'admin (client 2026-10-02) : objet complet des champs
  // modifies a chaque sauvegarde ({} = tout revient aux donnees d'origine).
  const hasOverrides = overrides && typeof overrides === 'object' && !Array.isArray(overrides);
  // Day Charter (case + prix a la journee) : objet complet a chaque sauvegarde.
  const hasDayCharter = day_charter && typeof day_charter === 'object' && !Array.isArray(day_charter);
  // Modele tarifaire charter (client 2026-10-15) : objet complet a chaque sauvegarde.
  const hasCharterModel = charter_model && typeof charter_model === 'object' && !Array.isArray(charter_model);
  // Prix admin : objet complet par type de charter a chaque sauvegarde (client 2026-10-31).
  const hasCustomPricing = !!custom_pricing && typeof custom_pricing === 'object';
  // Multi-selection : quand les listes sont fournies, la valeur unique suit le premier choix
  // (chaine vide = « aucune », qui vide aussi la colonne unique).
  const hasRegions = Array.isArray(regions);
  const hasSubRegions = Array.isArray(sub_regions);
  const regionValue = hasRegions ? (regions[0] || '') : region;
  const subRegionValue = hasSubRegions ? (sub_regions[0] || '') : sub_region;

  try {
    const rows = await sql`
      UPDATE yacht_selections
      SET
        custom_title = COALESCE(${custom_title}, custom_title),
        custom_description = COALESCE(${custom_description}, custom_description),
        custom_price = COALESCE(${custom_price}, custom_price),
        custom_highlights = COALESCE(${custom_highlights}, custom_highlights),
        internal_notes = COALESCE(${internal_notes}, internal_notes),
        contact_info = COALESCE(${contact_info}, contact_info),
        commission_rate = COALESCE(${commission_rate}, commission_rate),
        category = COALESCE(${category}, category),
        categories = COALESCE(${categories === null || categories === undefined ? null : JSON.stringify(categories)}::jsonb, categories),
        handicaps = COALESCE(${handicaps === null || handicaps === undefined ? null : JSON.stringify(handicaps)}::jsonb, handicaps),
        tags = COALESCE(${tags}, tags),
        region = NULLIF(COALESCE(${regionValue}, region), ''),
        sub_region = NULLIF(COALESCE(${subRegionValue}, sub_region), ''),
        regions = COALESCE(${hasRegions ? JSON.stringify(regions) : null}::jsonb, regions),
        sub_regions = COALESCE(${hasSubRegions ? JSON.stringify(sub_regions) : null}::jsonb, sub_regions),
        pets_allowed = COALESCE(${pets_allowed}, pets_allowed),
        groups_allowed = COALESCE(${groups_allowed}, groups_allowed),
        water_toys = COALESCE(${water_toys}, water_toys),
        extra_info = COALESCE(${extra_info}, extra_info),
        custom_pricing = COALESCE(${hasCustomPricing ? JSON.stringify(custom_pricing) : null}::jsonb, custom_pricing),
        day_charter = COALESCE(${hasDayCharter ? JSON.stringify(day_charter) : null}::jsonb, day_charter),
        charter_model = COALESCE(${hasCharterModel ? JSON.stringify(charter_model) : null}::jsonb, charter_model),
        admin_extra = COALESCE(${hasAdminExtra ? JSON.stringify(admin_extra) : null}::jsonb, admin_extra),
        overrides = COALESCE(${hasOverrides ? JSON.stringify(normalizeOverrides(overrides)) : null}::jsonb, overrides),
        updated_at = NOW()
      WHERE yacht_id = ${yacht_id}
      RETURNING *
    `;
    invalidateYachtsCache(); // apres l'ecriture (correctif 2026-11-04)
    return rows[0];
  } catch (error) {
    console.error('Erreur updateYachtEnrichedData:', error);
    throw error;
  }
}

/**
 * Met à jour la visibilité d'un yacht
 */
export async function updateYachtVisibility(yacht_id, is_visible) {
  invalidateYachtsCache();
  try {
    const rows = await sql`
      UPDATE yacht_selections
      SET is_visible = ${is_visible}, updated_at = NOW()
      WHERE yacht_id = ${yacht_id}
      RETURNING *
    `;
    invalidateYachtsCache(); // apres l'ecriture (correctif 2026-11-04)
    return rows[0];
  } catch (error) {
    console.error('Erreur updateYachtVisibility:', error);
    throw error;
  }
}

/**
 * Met à jour le statut featured d'un yacht
 */
export async function updateYachtFeatured(yacht_id, is_featured) {
  invalidateYachtsCache();
  try {
    const rows = await sql`
      UPDATE yacht_selections
      SET is_featured = ${is_featured}, updated_at = NOW()
      WHERE yacht_id = ${yacht_id}
      RETURNING *
    `;
    invalidateYachtsCache(); // apres l'ecriture (correctif 2026-11-04)
    return rows[0];
  } catch (error) {
    console.error('Erreur updateYachtFeatured:', error);
    throw error;
  }
}

/**
 * Met à jour l'ordre d'affichage de plusieurs yachts (bulk)
 */
export async function updateYachtOrder(updates) {
  invalidateYachtsCache();
  try {
    for (const { yacht_id, display_order } of updates) {
      await sql`
        UPDATE yacht_selections
        SET display_order = ${display_order}, updated_at = NOW()
        WHERE yacht_id = ${yacht_id}
      `;
    }
    invalidateYachtsCache(); // apres l'ecriture (correctif 2026-11-04)
    return { success: true };
  } catch (error) {
    console.error('Erreur updateYachtOrder:', error);
    throw error;
  }
}

/**
 * Supprime un yacht de la sélection
 */
export async function removeYachtFromSelection(yacht_id) {
  invalidateYachtsCache();
  try {
    await sql`
      DELETE FROM yacht_selections
      WHERE yacht_id = ${yacht_id}
    `;
    invalidateYachtsCache(); // apres l'ecriture (correctif 2026-11-04)
    return { success: true };
  } catch (error) {
    console.error('Erreur removeYachtFromSelection:', error);
    throw error;
  }
}

/**
 * Statistiques des sélections
 */
export async function getSelectionStats() {
  try {
    const stats = await sql`
      SELECT
        COUNT(*) as total,
        COUNT(*) FILTER (WHERE is_visible = true) as visible,
        COUNT(*) FILTER (WHERE is_featured = true) as featured,
        COUNT(DISTINCT category) FILTER (WHERE category IS NOT NULL) as categories,
        COUNT(DISTINCT region) FILTER (WHERE region IS NOT NULL) as regions
      FROM yacht_selections
    `;
    return stats[0];
  } catch (error) {
    console.error('Erreur getSelectionStats:', error);
    return { total: 0, visible: 0, featured: 0, categories: 0, regions: 0 };
  }
}

/**
 * Vérifie si un yacht est déjà dans la sélection
 */
export async function isYachtSelected(yacht_id) {
  try {
    const rows = await sql`
      SELECT 1 FROM yacht_selections WHERE yacht_id = ${yacht_id} LIMIT 1
    `;
    return rows.length > 0;
  } catch (error) {
    console.error('Erreur isYachtSelected:', error);
    return false;
  }
}

/**
 * Récupère les yachts sélectionnés avec leurs données enrichies
 */
export async function getSelectedYachtsWithData() {
  try {
    const rows = await sql`
      SELECT
        yacht_id, yacht_name, is_visible, is_featured, display_order,
        category, categories, handicaps, tags, custom_title, custom_description, custom_price,
        custom_highlights, internal_notes, cached_data, light_data, ankor_region,
        region, sub_region, regions, sub_regions, pets_allowed, groups_allowed, water_toys, extra_info,
        custom_pricing, day_charter, charter_model, overrides, admin_extra, created_at, updated_at
      FROM yacht_selections
      ORDER BY display_order ASC
    `;
    return rows;
  } catch (error) {
    console.error('Erreur getSelectedYachtsWithData:', error);
    return [];
  }
}

/**
 * Récupère les yachts de test (table test_yachts, séparée des sélections prod).
 * Utilisée par les pages de test pour éviter de re-fetch Ankor à chaque rendu.
 * Données seedées via scripts/seed-test-yachts.js.
 */
export async function getTestYachts() {
  try {
    const rows = await sql`
      SELECT yacht_id, cached_data FROM test_yachts ORDER BY created_at ASC
    `;
    return rows.map((r) => {
      const cached = typeof r.cached_data === 'string' ? JSON.parse(r.cached_data) : (r.cached_data || {});
      return { id: r.yacht_id, ...cached };
    });
  } catch (error) {
    console.error('Erreur getTestYachts:', error);
    return [];
  }
}

/**
 * Récupère un yacht de la sélection prod (yacht_selections) avec full_data.
 * Source de vérité utilisée par les fiches publiques yacht-detail-v6.
 */
export async function getSelectionYachtFullByName(name) {
  try {
    const pattern = `%${name}%`;
    // Nom exact d'abord (bateaux visibles en priorite), sinon « contient » (client 2026-12-20) :
    // evite que « ARCTIC » ouvre « ARCTIC WONDER ».
    const exact = await sql`
      SELECT *
      FROM yacht_selections
      WHERE LOWER(TRIM(yacht_name)) = LOWER(TRIM(${name}))
         OR LOWER(TRIM(cached_data->>'name')) = LOWER(TRIM(${name}))
         OR LOWER(TRIM(light_data->>'name')) = LOWER(TRIM(${name}))
      ORDER BY is_visible DESC NULLS LAST
      LIMIT 1
    `;
    const rows = exact.length ? exact : await sql`
      SELECT *
      FROM yacht_selections
      WHERE yacht_name ILIKE ${pattern}
         OR cached_data->>'name' ILIKE ${pattern}
         OR light_data->>'name' ILIKE ${pattern}
      LIMIT 1
    `;
    let r = rows[0];
    // Nom modifie dans la fiche admin : les cartes du site pointent vers ce nom.
    if (!r) {
      try {
        const byOverride = await sql`
          SELECT * FROM yacht_selections WHERE overrides->>'name' ILIKE ${pattern} LIMIT 1
        `;
        r = byOverride[0];
      } catch (e) { /* colonne overrides pas encore creee : ignore */ }
    }
    if (!r) return null;
    const cached = typeof r.cached_data === 'string' ? JSON.parse(r.cached_data) : (r.cached_data || {});
    const light = typeof r.light_data === 'string' ? JSON.parse(r.light_data) : (r.light_data || {});
    const full = typeof r.full_data === 'string' ? JSON.parse(r.full_data) : (r.full_data || null);
    // Reconstruire le mapping affichable (priorité cached > light)
    const merged = { ...light, ...cached };
    const fullData = full;
    const base0 = {
      id: r.yacht_id,
      name: r.yacht_name || merged.name,
      region: r.region,
      subRegion: r.sub_region,
      ...merged,
      // L'image principale et la galerie viennent de full.blueprint.images si dispo
      images: fullData?.blueprint?.images?.length
        ? [fullData.blueprint.images[0], ...fullData.blueprint.images.slice(1)]
        : (merged.images || (light.hero_image ? [light.hero_image] : [])),
      full: fullData,
    };
    // Fiche modifiee dans l'admin : les champs modifies remplacent ceux d'Ankor.
    const base = applyOverridesToDetail(base0, r.overrides);
    // Day Charter (case + prix admin), utilise par la fiche dans ce parcours.
    base.dayCharter = normalizeDayCharter(r.day_charter, r.custom_pricing);
    // Fiches de prix par type de charter (client 2026-10-31) : section « Charter Prices ».
    base.charterPrices = normalizeCharterPrices(r.custom_pricing, r.day_charter);
    // Tarifs saisis dans l'admin : ils remplacent le pricing Ankor de la fiche.
    const customAnkor = customPricingToAnkor(r.custom_pricing);
    if (!customAnkor) return base;
    const withPrice = applyCustomPricingToYacht(base, r.custom_pricing);
    return {
      ...withPrice,
      full: { ...(withPrice.full || {}), pricing: { ...((withPrice.full && withPrice.full.pricing) || {}), ...customAnkor } },
    };
  } catch (error) {
    console.error('Erreur getSelectionYachtFullByName:', error);
    return null;
  }
}

/**
 * Récupère un yacht test avec ses données Ankor complètes (full_data).
 * Cherche par nom (ILIKE). Utilisé par yacht-detail-v6 pour exploiter
 * description, blueprint, amenities, toys, entertainment, tenders, crew, pricing.
 */
export async function getTestYachtFullByName(name) {
  try {
    const pattern = `%${name}%`;
    const rows = await sql`
      SELECT yacht_id, cached_data, full_data
      FROM test_yachts
      WHERE cached_data->>'name' ILIKE ${pattern}
      LIMIT 1
    `;
    if (!rows[0]) return null;
    const r = rows[0];
    const cached = typeof r.cached_data === 'string' ? JSON.parse(r.cached_data) : (r.cached_data || {});
    const full = typeof r.full_data === 'string' ? JSON.parse(r.full_data) : (r.full_data || null);
    return { id: r.yacht_id, ...cached, full };
  } catch (error) {
    console.error('Erreur getTestYachtFullByName:', error);
    return null;
  }
}

/**
 * Récupère les IDs des yachts déjà sélectionnés
 */
export async function getSelectedYachtIds() {
  try {
    const rows = await sql`
      SELECT yacht_id FROM yacht_selections
    `;
    return rows.map(r => r.yacht_id);
  } catch (error) {
    console.error('Erreur getSelectedYachtIds:', error);
    return [];
  }
}

/**
 * Bulk upsert : insère ou met à jour plusieurs yachts d'un coup.
 * Idempotent : si yacht_id existe déjà, on met à jour light_data + ankor_region
 * sans toucher aux choix admin (region, sub_region, custom_*).
 */
export async function bulkUpsertYachts(yachts) {
  invalidateYachtsCache();
  let inserted = 0;
  let updated = 0;
  let skipped = 0;

  const countResult = await sql`SELECT COUNT(*) as count FROM yacht_selections`;
  let nextOrder = parseInt(countResult[0].count) || 0;

  for (const y of yachts) {
    if (!y.yacht_id || !y.yacht_name) {
      skipped++;
      continue;
    }
    try {
      const result = await sql`
        INSERT INTO yacht_selections (
          yacht_id, yacht_name, is_visible, is_featured, display_order,
          cached_data, light_data, full_data, cached_at, ankor_region, region
        )
        VALUES (
          ${y.yacht_id}, ${y.yacht_name}, true, false, ${nextOrder},
          ${y.cached_data ? JSON.stringify(y.cached_data) : null},
          ${y.light_data ? JSON.stringify(y.light_data) : null},
          ${y.full_data ? JSON.stringify(y.full_data) : null},
          NOW(), ${y.ankor_region}, ${y.ankor_region}
        )
        ON CONFLICT (yacht_id) DO UPDATE
        SET
          yacht_name = EXCLUDED.yacht_name,
          cached_data = COALESCE(EXCLUDED.cached_data, yacht_selections.cached_data),
          light_data = COALESCE(EXCLUDED.light_data, yacht_selections.light_data),
          full_data = COALESCE(EXCLUDED.full_data, yacht_selections.full_data),
          ankor_region = COALESCE(EXCLUDED.ankor_region, yacht_selections.ankor_region),
          cached_at = NOW(),
          updated_at = NOW()
        RETURNING (xmax = 0) AS inserted
      `;
      if (result[0]?.inserted) {
        inserted++;
        nextOrder++;
      } else {
        updated++;
      }
    } catch (err) {
      console.error(`bulkUpsertYachts erreur sur ${y.yacht_id}:`, err.message);
      skipped++;
    }
  }

  invalidateYachtsCache(); // apres l'ecriture (correctif 2026-11-04)
  return { inserted, updated, skipped, total: yachts.length };
}

/**
 * Migration : ajoute ankor_region + light_data si elles n'existent pas.
 * Safe à appeler plusieurs fois.
 */
export async function ensureV3Schema() {
  await sql`ALTER TABLE yacht_selections ADD COLUMN IF NOT EXISTS ankor_region VARCHAR(50)`;
  await sql`ALTER TABLE yacht_selections ADD COLUMN IF NOT EXISTS light_data JSONB`;
  await sql`ALTER TABLE yacht_selections ADD COLUMN IF NOT EXISTS full_data JSONB`;
  // Axe "catégories charter" (multi-sélection, indépendant des régions géo) : tableau JSONB de clés.
  await sql`ALTER TABLE yacht_selections ADD COLUMN IF NOT EXISTS categories JSONB DEFAULT '[]'::jsonb`;
  // Handicaps accommodés par le yacht (multi-sélection) : tableau JSONB d'ids (voir src/lib/handicaps.js).
  await sql`ALTER TABLE yacht_selections ADD COLUMN IF NOT EXISTS handicaps JSONB DEFAULT '[]'::jsonb`;
  // Multi-selection des regions / sous-regions ou le yacht apparait (client 2026-09-10).
  // `region` / `sub_region` (valeur unique) sont conserves = premier choix, pour compatibilite.
  await sql`ALTER TABLE yacht_selections ADD COLUMN IF NOT EXISTS regions JSONB DEFAULT '[]'::jsonb`;
  await sql`ALTER TABLE yacht_selections ADD COLUMN IF NOT EXISTS sub_regions JSONB DEFAULT '[]'::jsonb`;
  // Tarifs saisis dans l'admin par saison / region (client 2026-09-26) : tableau JSONB
  // de cartes { group, title, subtitle, price, currency, unit, zones } (voir lib/customPricing.js).
  await sql`ALTER TABLE yacht_selections ADD COLUMN IF NOT EXISTS custom_pricing JSONB DEFAULT '[]'::jsonb`;
  // Day Charter (client 2026-09-30) : { enabled, price, currency, apa, vat } (voir lib/customPricing.js).
  await sql`ALTER TABLE yacht_selections ADD COLUMN IF NOT EXISTS day_charter JSONB DEFAULT '{}'::jsonb`;
  // Fiche bateau modifiee dans l'admin (client 2026-10-02) : champs modifies uniquement
  // (voir lib/yachtOverrides.js).
  await sql`ALTER TABLE yacht_selections ADD COLUMN IF NOT EXISTS overrides JSONB DEFAULT '{}'::jsonb`;
  // Modele tarifaire charter (client 2026-10-15) : voir lib/charterModel.js. Admin uniquement.
  await sql`ALTER TABLE yacht_selections ADD COLUMN IF NOT EXISTS charter_model JSONB DEFAULT '{}'::jsonb`;
  // Admin uniquement (client 2026-11-01) : suivi des envois par categorie + contact du
  // central agent (interne, jamais publie). Voir lib/adminCategories.js.
  await sql`ALTER TABLE yacht_selections ADD COLUMN IF NOT EXISTS admin_extra JSONB DEFAULT '{}'::jsonb`;
  await sql`CREATE INDEX IF NOT EXISTS idx_yacht_sel_ankor_region ON yacht_selections(ankor_region)`;
  await sql`CREATE INDEX IF NOT EXISTS idx_yacht_sel_region ON yacht_selections(region)`;
  await sql`CREATE INDEX IF NOT EXISTS idx_yacht_sel_sub_region ON yacht_selections(sub_region)`;
  return { ok: true };
}

/**
 * Table de présence admin : chaque admin ping toutes les 30s pour signaler qu'il est là.
 * Permet d'afficher "X sessions actives" en haut du panel admin.
 */
export async function ensureAdminSessionsSchema() {
  await sql`
    CREATE TABLE IF NOT EXISTS admin_sessions (
      session_token TEXT PRIMARY KEY,
      last_seen_at TIMESTAMPTZ DEFAULT NOW()
    )
  `;
  await sql`CREATE INDEX IF NOT EXISTS idx_admin_sessions_last_seen ON admin_sessions(last_seen_at)`;
}

/**
 * Upsert présence + retourne le nombre de sessions admin actives (vues dans la dernière minute).
 */
export async function heartbeatAdmin(sessionToken) {
  await ensureAdminSessionsSchema();
  await sql`
    INSERT INTO admin_sessions (session_token, last_seen_at)
    VALUES (${sessionToken}, NOW())
    ON CONFLICT (session_token) DO UPDATE SET last_seen_at = NOW()
  `;
  // Nettoyage : supprime les sessions inactives depuis +10 min
  await sql`DELETE FROM admin_sessions WHERE last_seen_at < NOW() - INTERVAL '10 minutes'`;
  // Compte les sessions actives (heartbeat < 1 min)
  const rows = await sql`
    SELECT COUNT(*)::int as nb FROM admin_sessions
    WHERE last_seen_at > NOW() - INTERVAL '1 minute'
  `;
  return { activeCount: rows[0]?.nb || 0 };
}

export default sql;
