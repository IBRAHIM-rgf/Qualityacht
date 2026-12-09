// GET /api/pet-cards — photos et textes des cartes « Onboard Companions » (public).
// `admin: true` seulement avec une session d'administration valide : la page affiche
// alors les outils d'edition (jamais visibles des visiteurs).
import { hasValidAdminSessionFromRequest, isAdminAuthConfigured } from '@/lib/adminAuth';

export const dynamic = 'force-dynamic';
const NO_STORE = { 'Cache-Control': 'no-store' };

export async function GET(request) {
  const admin = isAdminAuthConfigured() && hasValidAdminSessionFromRequest(request);
  try {
    const { getPetCards } = await import('@/lib/petCards');
    return Response.json({ cards: await getPetCards(), admin }, { headers: NO_STORE });
  } catch (error) {
    console.error('GET /api/pet-cards:', error);
    return Response.json({ cards: {}, admin }, { headers: NO_STORE });
  }
}
