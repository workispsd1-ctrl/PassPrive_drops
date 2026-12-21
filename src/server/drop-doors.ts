import 'server-only';
import { FIRST_DOOR, type DropDoor } from '@/lib/doors';
import { dbConfigured, rpc } from './db';

type Partner = Omit<DropDoor, 'no' | 'photo' | 'support'> & { id: string; support?: string };

// The Privé Drops, in drop order. Only these restaurants are shown: to add, remove or reorder a drop, edit this list.
// Photos and the small print under the headline come live from each restaurant's offers in the partner dashboard.
const PARTNERS: Partner[] = [
  { id: '2a77dd5b-e7c7-490c-a434-0262dda5f4cd', ...FIRST_DOOR },
  { id: '3620596c-d551-4311-ba1d-cc16de7717e0', name: 'Altimate Sushi', place: 'Grand Baie', head: ['Free mocktail', 'with your meal'], pill: ['1 meal', '1 mocktail'] },
  { id: '458129c0-dedf-4f30-9636-ec5137defc9b', name: 'A Sugar Affair', place: 'Ebène', head: ['10% off', 'cakes & savouries'], pill: null },
  { id: '217dd09d-0857-4cef-b7b9-9e6cef335796', name: 'Il Padrino', place: 'Flic en Flac', head: ['Up to 10% off', 'your final bill'], pill: null },
  { id: 'f976a505-f1b0-494c-8cd3-0fb35e5d5ece', name: 'Coffee Eight', place: 'Port Louis', head: ['10% off', 'your bill'], pill: null },
  { id: '0be1215e-d635-48c9-8cae-651a8857a0b9', name: 'Pirates Pizza', place: 'Beau Bassin', head: ['5% off', 'bills over Rs 1,000'], pill: null },
  { id: '83047d84-71d1-455f-ab26-b663194035a0', name: 'Makalapo', place: 'Grand Baie', head: ['Free welcome drink', 'or mocktail'], pill: ['1 visit', '1 drink'] },
  { id: '3a319288-f8a7-4663-82e9-a7ad49ca4ff9', name: 'Chez Tino', place: "Trou d'Eau Douce", head: ['Free dessert', 'with your meal'], pill: ['1 meal', '1 dessert'] },
];

interface Row {
  restaurant_id: string | null;
  cover_image: string | null;
  description: string | null;
}

// Only https images from our own storage; anything else is dropped rather than rendered.
const safePhoto = (v: unknown) => {
  const s = typeof v === 'string' ? v.trim() : '';
  return /^https:\/\/[a-z0-9-]+\.supabase\.co\/storage\//i.test(s) ? s : null;
};

/** Every drop with its live photo and offer text. Always returns all drops; live data only fills in. */
export async function dropDoors(): Promise<DropDoor[]> {
  const live = new Map<string, { photo: string | null; text: string[] }>();
  if (dbConfigured()) {
    try {
      const rows = (await rpc<Row[]>('drop_partner_offers', { p_restaurants: PARTNERS.map((p) => p.id) }, 300)) ?? [];
      for (const r of rows) {
        if (!r.restaurant_id) continue;
        const e = live.get(r.restaurant_id) ?? { photo: safePhoto(r.cover_image), text: [] };
        const d = (r.description ?? '').trim();
        if (d) e.text.push(d);
        live.set(r.restaurant_id, e);
      }
    } catch (e) {
      console.error('[drops/doors]', e instanceof Error ? e.message : String(e));
    }
  }
  return PARTNERS.map(({ id, support, ...p }, i) => {
    const l = live.get(id);
    return {
      ...p,
      no: String(i + 1).padStart(2, '0'),
      photo: l?.photo ?? null,
      // A hand-written line wins (Cyclone's three treats); otherwise the offer's own description.
      support: support || l?.text.join(' ') || `${p.head.join(' ')}.`,
    };
  });
}
