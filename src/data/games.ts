// Every game BAN prices, in the order the landing page shows them. The ids
// are go-mtgban's game names (mtgmatcher.AllGames); a new game goes here too.

export interface Game {
  /** go-mtgban's name for the game. */
  id: string;
  /** Full name, as the game spells it. */
  name: string;
  /** Short name shown under the MTGBAN wordmark on the tile. */
  label: string;
  /** The game's own BAN site. */
  host: string;
  url: string;
  /** Tile image, served from public/. */
  icon: string;
}

// The shared BAN logo, until per-game icons are settled (mtgban-website#909).
const defaultIcon = '/img/ban-round.png';

interface GameEntry {
  id: string;
  name: string;
  subdomain: string;
  label?: string;
  icon?: string;
}

const entries: GameEntry[] = [
  { id: 'magic', name: 'Magic: The Gathering', label: 'Magic', subdomain: 'mtg' },
  { id: 'pokemon', name: 'Pokémon', subdomain: 'poke' },
  { id: 'lorcana', name: 'Lorcana', subdomain: 'lorcana' },
  { id: 'onepiece', name: 'One Piece', subdomain: 'onepiece' },
  { id: 'yugioh', name: 'Yu-Gi-Oh!', subdomain: 'yugioh' },
  { id: 'riftbound', name: 'Riftbound', subdomain: 'riftbound' },
  { id: 'fleshandblood', name: 'Flesh and Blood', subdomain: 'fab' },
  { id: 'gundam', name: 'Gundam', subdomain: 'gundam' },
  { id: 'palworld', name: 'Palworld', subdomain: 'palworld' },
];

export const games: readonly Game[] = entries.map((e) => {
  const host = `${e.subdomain}.ban.cards`;
  return {
    id: e.id,
    name: e.name,
    label: e.label ?? e.name,
    host,
    url: `https://${host}/`,
    icon: e.icon ?? defaultIcon,
  };
});
