// POST /api/admin/pet-cards — enregistre les photos et textes des cartes
// « Onboard Companions » (bouton « Enregistrer » des pages Pet-Friendly).
// Reserve a une session d'administration valide.
import { guardAdminRoute } from '@/lib/adminAuth';
import { BREEDS } from '@/app/charters/pet-friendly/_companions/breeds';

const NAMES = new Set(BREEDS.map((b) => b.name));
const okUrl = (u) => u == null || (typeof u === 'string' && u.length < 20000 &&
  (/^https:\/\/[a-z0-9.-]+\.public\.blob\.vercel-storage\.com\//i.test(u) || /^data:image\/(jpeg|png|webp);base64,/.test(u)));
const okText = (t) => t == null || (typeof t === 'string' && t.length <= 120);

export async function POST(request) {
  const denied = guardAdminRoute(request);
  if (denied) return denied;
  try {
    const { cards } = await request.json();
    if (!cards || typeof cards !== 'object') return Response.json({ error: 'bad_request' }, { status: 400 });
    const clean = {};
    for (const [breed, c] of Object.entries(cards)) {
      if (!NAMES.has(breed) || !c) continue;
      if (![c.real, c.blur].every(okUrl) || ![c.weight, c.coat, c.height].every(okText)) {
        return Response.json({ error: 'bad_value', breed }, { status: 400 });
      }
      clean[breed] = { real: c.real ?? null, blur: c.blur ?? null, weight: c.weight?.trim() || null, coat: c.coat?.trim() || null, height: c.height?.trim() || null };
    }
    const { savePetCards } = await import('@/lib/petCards');
    await savePetCards(clean);
    return Response.json({ success: true, saved: Object.keys(clean).length });
  } catch (error) {
    console.error('POST /api/admin/pet-cards:', error);
    return Response.json({ error: 'server_error' }, { status: 500 });
  }
}
