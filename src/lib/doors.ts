/** One drop: a card in the Privé Drops strip and, when picked, the big deal tile. */
export interface DropDoor {
  /** The restaurant (restaurants.id). The guest's PIN is checked against this restaurant. */
  id: string;
  /** "01", "02", ... */
  no: string;
  /** Short name printed on the card and the tile. */
  name: string;
  /** Town or area, shown on the tile. */
  place: string;
  /** Headline on the tile: big first line, optional serif second line. */
  head: [string, string?];
  /** One or two sentences under the headline. From the live offer when there is one. */
  support: string;
  /** Small pill on the tile, e.g. ["1 meal", "1 treat"]; null hides it. */
  pill: [string, string] | null;
  /** The restaurant's cover photo from the partner dashboard, or null for the stock photo. */
  photo: string | null;
  /** Codes left at this restaurant, for the "X left" badge on its card. Unset (or 0) hides the badge. */
  left?: number | null;
}

/** Drop 01, used where the live list is not available (preview pages, database down). */
export const FIRST_DOOR: DropDoor = {
  id: '2a77dd5b-e7c7-490c-a434-0262dda5f4cd',
  no: '01',
  name: 'Cyclone',
  place: 'Ebène',
  head: ['Free treat', 'with your meal'],
  support: 'Iced tea with a Chicken Burger, thé artisanal with a Pizza, or a Mini Moelleux Choco with selected mains. On the house.',
  pill: ['1 meal', '1 treat'],
  photo: null,
};

/** Google Maps search for the venue, for the Directions button. */
export const directionsUrl = (d: DropDoor) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${d.name}, ${d.place}, Mauritius`)}`;
