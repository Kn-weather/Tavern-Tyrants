# Critical Elements: Tavern & Tyrants — Update Log

Personal + repo record of every accepted change. Newest first. Never rewrite or delete
earlier entries — append only. (A standing directive inside the game HTML asks any AI
code editor to keep this file and the patch updated automatically on every accepted
change; search the HTML for `AI-EDITOR STANDING DIRECTIVE`.)

---

## v26.12.22-W-1 — 2026-12-21

**Settings rebuilt WoW-style + Quick Bet bug fix + GUILDS AT WAR world expansion.**
Build: `index v26.12.22-W-1.html` (7,178,114 bytes, sha256 `750555591387894a…`).
Patch: `critical_elements_v26.12.22.patch` (139,737 bytes, 1,994 lines, 22 hunks,
sha256 `c7fcc000afe03e6a…`), chain `v26.12.22-5 → W-1`; dry-run and byte-identical
apply-check both pass. Header keeps the original naming convention
(`upload/index.html` → `download/index.html`).

### Settings — WoW-style vertical tab rail (user request, WoW settings menu as the model)
- The tabs moved from a compressed horizontal strip *inside* the window to a **vertical
  rail down the left edge of the window frame**, like the World of Warcraft options
  screen: the rail is part of the frame (`border-right` + inset shading), not content.
- 205px rail on desktop, icon + label per tab (🔊 Audio / ✨ Graphics / 💾 Save / Load /
  💀 Reset); the active tab gets a gold left-edge glow. The rail never scrolls and never
  wraps — **only the content pane to its right scrolls**, so the old inner scrollbar is
  gone.
- Phones: the rail collapses to a **56px icon bar** (labels hidden), verified with no
  horizontal page scroll at 375px; all four tabs switch panels correctly.

### Bug fix — 1-Click Quick Bet (was "takes 10% of water mana, but lets you bet in wave 1 with no water mana")
- Root cause: `Math.max(10, …)` forced a 10-mana floor, so a wave-1 save with a tiny
  pool could trigger a "10%" bet that was actually a much larger share of the pool —
  betting mana the save did not effectively have.
- The wager is now a **true 10% of the current highest mana element** (any element —
  fire/water/earth/wind/heart, whichever pool is largest), with a sane minimum of 5.
- A real affordability check runs first: all-tiny pools (the wave-1 case) are refused
  with a clear error instead of quietly betting phantom mana. Verified live: pools
  {3,0,2,4,1} → refused, no deduction; pool 1000 fire → took exactly 100 from fire.
- **Tooltip added** to the button (user request): it states the exact wager before the
  click, updates per render, and disables itself when the bet is unaffordable — e.g.
  *"Quick Bet: wagers 5 💧 — 10% of your highest pool (22 💧). Win ~50%: +50% DMG Buff
  for 3 min and a 🪙 Gold payout near double the wager. Lose: the 5 💧 is gone."*

### v26.12.22-6 — 2026-12-21 (carried by this patch, recorded retroactively)
- Settings & Save rebuilt as a modern tabbed menu (Audio / Graphics / Save & Load /
  Reset): master volume, per-sound-effect sliders, master mutes, painted-monster /
  icon-set / visual-effects toggles, export/import presets, armed-confirm hard reset.
- The duplicated bottom button row is gone; the Prestige button moved up into the HUD
  next to Tavern with its renown badge.

### v26.12.22 (earlier batches — already in the previous patch; kept for the record)
- fighter-market mean reversion, quantity-box fix, Broker's Ledger pause, gold-pill
  flash, wallet rotate, Simpleton Quantities.
- market batch 2: per-element cost basis, stationary A–Z sort, fighter 📜 profiles.
- profile batches: D&D stat blocks (STR/DEX/CON/INT/WIS/CHA + d20 modifiers), named
  venues and stakes, running bout schedule.
- bout batch: bouts settled by real d20 stat contests; ⚔️ Tale of the Tape, 📅 Scheduled
  board, market event toasts, Fighting Pit Stable.
- fumble batch: the villain's evil laugh, gated by the 😈 Fumble laugh switch.

### Verification for this entry
- 14/14 script blocks parse (`node --check`); browser load with **zero page errors**.
- Settings geometry asserted in-browser: rail `column` direction, 205px, left of the
  pane, no inner scroll; badge reads `v26.12.22-W-1`; all four tabs switch correctly.
- Quick bet regressions asserted in-browser: tiny pools refused; large pool takes true
  10% of the highest element; tooltip renders with correct element and wager.
- Patch regenerated and proven: `patch --dry-run` OK; applying it to `-5` reproduces
  the W-1 file **byte-identically**.

---

## Patch history
- `critical_elements_v26.12.22.patch` (current): chain `v26.12.22-5 → v26.12.22-W-1`.
- Supersedes the pre-`-5` patch: chain base → `v26.12.22-5` (kept in personal records;
  its new side ends at the fumble batch, which is entirely contained in `-5`).
- Base naming inside the patch file follows the original convention
  (`upload/index.html` → `download/index.html`), so it applies with
  `patch index.html < critical_elements_v26.12.22.patch`.
