# Hand Betting Game

A small Mahjong-tiled Hi-Lo game. You're dealt a hand of two tiles, you call whether the *next* hand will total higher or lower, and the tile values themselves shift as you play. Built as a technical assessment for Penny Software.

## Setup

Requires Node 20+.

```bash
npm install
npm run dev      # start the dev server on http://localhost:5173
npm run build    # type-check + production build
npm run test     # domain test suite (32 tests)
npm run lint     # ESLint
```

## How the game plays

The deck starts with 64 tiles: numbers 1–9 (four copies each), three Dragons (Red, Green, White), and four Winds (East, South, West, North). Every hand is two tiles drawn from the top of the pile.

**Tile values:**
- **Number tiles** are worth their face value and never change.
- **Dragons and Winds** start at 5. Their value is tracked *per type* — every copy of "Red Dragon" shares one number that evolves over the game. If the type appears in a hand you called correctly, its value gains +1. If it appears in a hand you called wrong, it loses −1.

**Betting:** you see the current hand and its total, then bet **Higher** or **Lower** on the *next* hand's total. +1 score on a correct call, −1 on a wrong one. A separate streak counter tracks consecutive correct calls. Ties count as losses either way (standard Hi-Lo).

**Deck flow:** played tiles go to the discard pile. When the draw pile empties, the discard is reshuffled back in — but only twice. The third time the draw pile empties, the game ends.

**Game over** when either:
- Any tile type's value hits exactly 0 or 10, or
- The draw pile empties for the third time.

A few rules the brief left ambiguous were resolved deliberately:
- **Ties** = loss for both directions.
- **Duplicate types within one hand** each adjust the shared value independently — two Red Dragons in a winning hand swings that type by +2 in a single resolution.
- **Boundary hit mid-hand**: if a value hits 0 or 10 partway through applying a hand's tiles, the rest of the tiles in that hand are skipped — the game ends the instant the boundary is touched, never past it.
- **Leaderboard**: the brief didn't specify a backend, so scores live in `localStorage`. Swapping to a real backend is a single class behind `ILeaderboardRepository`.

## How the code is laid out

Three layers with a hard boundary — `src/domain/` is pure TypeScript and never imports React or touches the DOM.

```
src/
  domain/          tiles, deck, hand, valuation, betting, scoring, engine
  infrastructure/  concrete adapters — randomness, localStorage leaderboard
  ui/              React — pages, components, hooks, styles, assets
```

The point of the split: rules are testable in isolation, and the UI can be redesigned without touching game logic.

## The approach in prose

The choices that matter most, in the order they matter:

- **Rules are pluggable, not hardcoded.** The `GameEngine` takes three things at construction: a hand-size strategy, a bet-resolution strategy, and a scoring strategy. Each is an interface with one implementation today. That's what makes the "add a new feature live in the onsite" scenario cheap — a new bet type or scoring scheme is a new class, not a rewrite of the engine.

- **The engine doesn't know React exists.** It emits typed events (`HandDrawn`, `BetResolved`, `TileValueChanged`, `PileReshuffled`, `GameOver`) and the UI subscribes via hooks. If you rip out React tomorrow and put a CLI on top, the domain doesn't move.

- **Tiles are declared as config, not code.** `TileTypeRegistry` is a list of `{ id, category, copies, faceValue? }` entries. The `DeckFactory` reads it and stamps out the 64 tiles. Adding a new tile category (Flowers, Seasons) is a config change — the deck, engine, and even most of the UI don't care.

- **Randomness is injected.** The engine takes an `IShuffler`, never calls `Math.random()` directly. The trickiest rules (exact 0/10 boundaries, third-reshuffle-is-game-over) are deterministically testable because tests pass in a scripted shuffler.

- **The state machine is a discriminated union, not a class hierarchy.** `Landing | Playing | GameOver` as tagged data. Three phases with no per-phase behavior didn't justify class-per-state; a union gives the same "no impossible state" guarantee with far less code, and TypeScript enforces exhaustive handling at every call site.

- **The leaderboard sits behind a repository interface.** UI components that only *display* scores depend on a narrow read-facing surface, not the full submit-included interface. Swapping localStorage for a backend is a drop-in replacement.

- **Command pattern was deliberately not used.** History is a read-only log, not an undo mechanism, so command objects would have added ceremony with no payoff today. If a future request needs undo or replay, the event stream is already a full log and `placeBet()` is already the single entry point — it's a small addition, not a rewrite.

## Extension seams

The seams designed for "add a feature live":

| To change... | Touch this |
|---|---|
| Hand size (currently 2) | Swap `IHandSizeStrategy` in `GameEngine` construction |
| Add a bet type (e.g. "Bet Equal") | Extend `BetDirection` + `IBetResolutionStrategy` |
| Change scoring (e.g. streak multiplier) | New `IScoringStrategy` implementation |
| Add a tile category (e.g. Flowers) | Add to `TileTypeRegistry` + drop `<typeId>.png` in `src/assets/tiles/` |
| Swap leaderboard backend | New `ILeaderboardRepository` implementation |
| Add undo/replay of bets | Event stream is already a full log; `GameEngine.placeBet()` is the single entry point |

## Tile artwork

Non-number tile faces (Dragons, Winds) are generated once via fal.ai's FLUX model and shipped as static PNGs in `src/assets/tiles/`. `TileFace.tsx` looks them up by `tile.typeId` via `import.meta.glob` — there is no hardcoded map. Adding a new tile means dropping `<typeId>.png` into that folder; no UI code changes. Regenerate with:

```bash
FAL_KEY=<your-key> node scripts/generate-tiles.mjs
```

Number tiles stay as clean CSS numerals — they read faster at a glance during betting.

## Testing

32 tests, all on the domain layer, targeting the rules most likely to hide a bug: 64-tile composition counts, per-type value sharing across tile copies, number-tile immutability, first-hand-has-no-bet, Hi-Lo correctness in both directions with real value mutation (verified via the event stream), the third-reshuffle-is-game-over rule, and the exact 0/10 boundary never overshooting.

UI coverage is intentionally light. The full loop was verified by playing complete games in a browser (both game-over paths, leaderboard write-back), which is also how two rendering bugs were caught — Framer Motion's inline transform silently overriding a CSS layout transform, and an absolutely-positioned container collapsing to zero width. Neither would have surfaced in a type-check or a unit test. No E2E suite; out of scope for a 4-day timeline, and called out here rather than silently skipped.

## Handwritten vs. AI-assisted

This project was built with Claude (Anthropic) doing the implementation — every line of code, every test, and all CSS was AI-generated. The tile artwork was generated by fal.ai's FLUX model via a small script (`scripts/generate-tiles.mjs`).

The human's role was direction and review, not typing:
- Resolving the spec's ambiguous rules through explicit Q&A (hand size, bet resolution, scoring, reshuffle semantics, tile-value scope) *before* any code was written.
- Approving the architecture and design-pattern choices.
- Reviewing each phase's output.
- Setting house-style constraints (no code comments, no generic boilerplate) that shaped how the code was written.

The AI also drove its own verification — running the app in a real browser via Playwright to catch and fix bugs that static checks (build, lint, tests) missed.
