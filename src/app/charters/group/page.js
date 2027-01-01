import { seo } from '@/lib/seoMeta';
import ItemsGrid from "../../components/ItemsGrid";
import { destinations } from "../destinationsData";


// Titre et description Google (SEO etape 3, client 2026-11-01).
export const metadata = seo('/charters/group');
// Hero : nouvelle photo fournie par la cliente. Le badge present dans l'image
// fait partie du media client : il n'est ni retire ni retouche.
//
// Copie LOCALE des destinations : seule la carte Caraibes est redirigee vers le
// guide Group dedie, pour ne pas contaminer les autres funnels Charter. Les
// quinze autres conservent strictement leur destination actuelle, et
// destinationsData.js n'est pas modifie — meme schema que last-minute,
// accessible et pet-friendly. ItemsGrid, partage, n'est pas touche.
const GROUP_GUIDES = {
  "Caraïbes": "/charters/group/carribbean",
  Bahamas: "/charters/group/bahamas",
  // Group North America (client 2026-11-08).
  "North America": "/charters/group/north-america",
  // Group Antarctica (client 2026-12-07).
  "The Antarctica": "/charters/group/antarctica",
};

const groupItems = destinations.map((d) =>
  GROUP_GUIDES[d.title] ? { ...d, href: GROUP_GUIDES[d.title] } : d
);

export default function GroupCharter() {
  return (
    <ItemsGrid
      title="Group Yacht Charter"
      // Hero video (client 2027-01-01), comme Day Charter et Destinations.
      heroVideo="/media/client/2027-01-01/group-hero/hero.mp4"
      heroVideoPoster="/media/client/2027-01-01/group-hero/poster.jpg"
      heroVideoCover
      bgImage="/images/services-bg.png"
      items={groupItems}
    />
  );
}
