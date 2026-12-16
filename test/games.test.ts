import { describe, expect, it } from 'vitest';
import { games } from '../src/data/games';

describe('games', () => {
  it('lists the nine games in order', () => {
    expect(games.map((g) => g.id)).toEqual([
      'magic',
      'pokemon',
      'lorcana',
      'onepiece',
      'yugioh',
      'riftbound',
      'fleshandblood',
      'gundam',
      'palworld',
    ]);
  });

  it('uses the agreed hosts', () => {
    expect(games.map((g) => g.host)).toEqual([
      'mtg.ban.cards',
      'poke.ban.cards',
      'lorcana.ban.cards',
      'onepiece.ban.cards',
      'yugioh.ban.cards',
      'riftbound.ban.cards',
      'fab.ban.cards',
      'gundam.ban.cards',
      'palworld.ban.cards',
    ]);
  });

  it('points every url at https://<host>/', () => {
    for (const g of games) {
      const url = new URL(g.url);
      expect(url.protocol).toBe('https:');
      expect(url.hostname).toBe(g.host);
      expect(url.pathname).toBe('/');
    }
  });

  it('has unique ids and hosts', () => {
    expect(new Set(games.map((g) => g.id)).size).toBe(games.length);
    expect(new Set(games.map((g) => g.host)).size).toBe(games.length);
  });

  it('labels Magic as Magic and names Pokémon with its accent', () => {
    expect(games.find((g) => g.id === 'magic')?.label).toBe('Magic');
    expect(games.find((g) => g.id === 'pokemon')?.name).toBe('Pokémon');
  });

  it('defaults every icon to the shared BAN logo', () => {
    for (const g of games) expect(g.icon).toBe('/img/ban-round.png');
  });
});
