# Critical Elements: Tavern & Tyrants — Update Log

Personal + repo record of every accepted change. Newest first. Never rewrite or delete
earlier entries — append only. (A standing directive inside the game HTML asks any AI
code editor to keep this file and the patch updated automatically on every accepted
change; search the HTML for `AI-EDITOR STANDING DIRECTIVE`.)

---

## v26.12.22-W-8 — 2026-12-22

**End-game save, augment schedule and stat caps.** Build:
`index v26.12.22-W-8.html` (7,250,861 bytes, sha256 `b8ee543298bb2bc6…`).
Patch: `critical_elements_v26.12.22.patch` (287,247 bytes, 3,465 lines, 85
hunks, sha256 `afa389ed4fa8feb4…`), chain `v26.12.22-5 → W-8`; apply-check is byte-identical.

- **Augment drafts** now drop from the Chapter Boss of Levels 10, 20, 30, 40 and 50
  (waves 100-500), 5 per run. Was every 5th wave (2 per level). Gold bounty and boss
  mana burst stay every 5th wave. Retiring and the dev run-reset no longer deal a
  free draft. "Augment Collector" trophy lowered from 10 to 5.
- **Stat caps**: STR/DEX/CON/CHA top out at 10 + Level (20 from Level 10). Buy
  buttons read "Level Cap" or "Maxed" (with a MAX chip, like the Mana Gear forge).
- **End-Game preset rebuilt**: all 23 perks at max rank, all 36 map sites, full
  Guild Tavern, allied guilds and leased bars, Subterfuge tree, Mana Gear 25, stats
  20, 5 augments, hirelings balanced so every mana pool stays net positive.
- **Bug fix**: the perf-guard memo read `window.state`/`window.GAME_DB` (both
  undefined), so every augment, perk and quest-item bonus evaluated to 0.
- **Known balance gap (not changed)**: with the end-game preset (about 28k party
  DPS), wave 100 has 4.2e15 HP, so the first augment draft is out of practical reach
  on the current HP curve.

## v26.12.22-W-7 — 2026-12-22

**Long-awaited fixes batch — three user-reported issues.** Build:
`index v26.12.22-W-7.html` (7,244,822 bytes, sha256 `d5fbf9b36d3b5c30…`).
Patch: `critical_elements_v26.12.22.patch` (255,181 bytes, 3,226 lines, 69
hunks, sha256 `cbae8946d0531a15…`), chain `W-6 → W-7`; dry-run and
byte-identical apply-check both pass.

- **Buffs clipping behind the arena window — fixed (CSS).** The bar
  (`#active-effects-bar`) was a flex child with `min-height:0`; under height
  pressure it crushed to 0 while its pills painted under the arena (whose
  children sit at z-index 2). Now `:not(:empty)` gets `min-height:26px`,
  `max-height:78px`, `overflow-y:auto` — never below one pill row, scrolls
  inside itself if still squeezed. Live-verified at 1280×full and 577px vh:
  6 pills, bar 59px, gap 0, not clipped.
- **Saved-for-later draft lost on next trigger — fixed with a real queue.**
  `state.draftQueue` (entries `{offerings, savedAtWave}`, cap 12). Banking
  lives ONLY at the every-5th-wave trigger site — not in
  `generateNewAugmentDraft`, which is also the reroll path (banking there
  would sell queue rounds for 200💧; closed by design, verified: queue 0
  across a reroll). `loadQueuedDraft` swaps without loss, skips dead rounds,
  splices the picked one. A 📜 "Banked Drafts (N)" strip renders atop the
  draft window; opening the modal with an empty table auto-loads the oldest
  round. Queue round-trips in the save; retire/dev-reset clears it.
- **Augments are free boss rewards (friends' suggestion, adopted); reroll
  keeps its 200💧 (user's explicit keep).** `buyDraftAugment` charges
  nothing; card footers read "🎁 Boss Reward — no cost", buttons "🎁 Claim
  Free & Lock Other 2" (affordability dead code removed). Two holes closed
  with free cards: no more auto-generate on empty (the "View Drafts" button
  could have minted a free round at wave 1 — now rounds only exist from the
  trigger, a banked load, or dev-force; empty table shows an honest hint and
  the reroll button disables), and the trigger toast says "boss reward".
  Reroll untouched: 200💧, refused at 0 water, never banks.
- **Docs**: modal subtitle, guide §4 (augments + water tile + heart tile),
  tutorial step_augments, header CTA tooltip all updated. DB cost fields on
  the 23 augment entries stay in place (unused; removing them would break
  old saves for zero benefit).
- Verified: 14/14 blocks parse; fresh boot clean; real wave-5 trigger banks
  + deals; free claim 0 mana; save→reload (2-round queue intact); zero
  console errors.

## v26.12.22-W-6 — 2026-12-22

**Template batch — the purchased GDevelop "Idle Clicker Template" ported where
it improves us.** Audit first, then port only the real gaps; nothing removed.

Build: `index v26.12.22-W-6.html` (7,235,044 bytes, sha256 `115df669b36fa0e3…`).
Patch: `critical_elements_v26.12.22.patch` (233,847 bytes, 2,971 lines, 58 hunks,
sha256 `2bd9fabaf1b38b9d…`), chain `v26.12.22-5 → W-6`; dry-run and
byte-identical apply-check both pass.

- **Audit** — 1 scene, 65 objects, 20 top-level events (215 documenting
  comments), full variable table dumped. Its boss structure (10-phase cycle,
  boss at phase 10 → level +1, +4 enemy HP) independently CONFIRMS W-5's
  chapter design.
- **Already have** (no action): welcome-back screen (fx `offline()` card),
  affordability feedback, number formatting, gold FX, unlockable upgrade rows,
  auto-attacker allies, save system — ours exceeds the template in each.
- **Ported — Treasure Mimic waves**: its 1-in-26 lucky chest became a piñata.
  On non-boss, non-every-5th waves, an 8% chance (Dev-DB `chestSpawnChance`,
  clamped 0–50%) swaps the wave's monster for a weak chest (HP = 2× click
  damage — a gift, never a gate). Popping it pays 15×level gold + an
  every-element mana burst (2+level/2 each), coin sound, log line, 🎁 toolbar
  badge, re-skinned name/emoji/badge. Never replaces a Chapter Boss or draft
  wave; never counts as a boss kill. Flag round-trips in the save; the roll
  fires only when the wave CHANGES (`lastRollWave` guard; boot call trusts
  current state so a reload neither eats nor mints a chest).
- **Ported — Chapter-Boss pre-warning**: its phase-9 boss-icon alert became a
  ⚠️ toast + log line on entering W9/10, deduped per wave (`lastWarnWave`).
- **Guide**: §1 gained one g-note covering both mechanics.
- **Held as future plan** (scope decisions, not gaps): Firebase
  leaderboard/username (needs a live backend — not single-file offline HTML;
  would require the user's own Firebase project), and the 8.2MB art/music
  pack (would more than double the 7.2MB single file for cosmetic gain; fx
  layer already fully juices the game).
- Verified end-to-end: 14/14 blocks parse; forced chest at wave 3 → HP
  exactly 2× click damage, 🎁 name/badge; kill → +15 gold, +3 every element,
  coin sound, log; flag non-sticky; same-wave guard keeps a force-flagged
  chest; pre-boss toast on entering wave 9; save→reload restored the chest
  flag exactly; zero console errors.

## v26.12.22-W-5 — 2026-12-22

**Leveling batch — chapter & level system, gates re-keyed to levels.** Ten waves
now form a Level; every 10th wave is a Chapter Boss (1.75x HP), and slaying it
dings the player one level. Per the user's design goals: slower learning
progression (less "learn everything on day one") and longer gameplay.

Build: `index v26.12.22-W-5.html` (7,226,433 bytes, sha256 `2fa8236579c8a48a…`).
Patch: `critical_elements_v26.12.22.patch` (222,254 bytes, 2,856 lines, 53 hunks,
sha256 `72ce6254c1ce1162…`), chain `v26.12.22-5 → W-5`; dry-run and
byte-identical apply-check both pass.

- **Derived levels, zero migration** — `state.wave` keeps counting globally;
  Level = `floor((wave-1)/10)+1`. Nothing stored, so old saves load correct
  instantly, and every existing curve (monster HP `hpScale^wave`, renown,
  guild income) reads the global wave unchanged.
- **Chapter Boss** — 1.75x HP (`chapterBossHpMult` global, editable in Dev DB)
  on top of the deck's own exponential curve; "☠️ " name prefix. The existing
  every-5th-wave gx machinery (Boss Bounty, gold drop, aura) stays untouched
  and stacks.
- **The Ding** — killing the wave-10 boss pays a gold Ding Bonus (30 at L1,
  x1.5/level), fires the `levelDingFX` celebration (banner + plaque pulse +
  coin sound, all guarded), logs it, and triggers the new tutorial step.
- **Gates re-keyed to levels** (pokeclicker's region/badge pattern): core-loop
  waves 2/3/4/6 stay (tested pacing); Level 2 opens the tavern's back rooms
  one at a time (dev 11, slots 11, blackjack 13, dice 15, market 17); the
  Level 3 ding (wave 21) brings Subterfuge + the Prestige button together;
  gw stays 15 (the GvG engine's real first-encounter wave). Roadmap pill and
  guide teasers speak Level first with wave precision.
- **Guide & tutorial** — §1 gained the chapter paragraph up front; §7 now says
  the Prestige button appears at Level 3 and Retiring unlocks at Level 5
  (Wave 50); §12's relic list and the two Guild House relic labels now say
  Level 5 / Level 10. New tutorial step 6 "Level Up!" (first ding);
  saves/prestige/guilds renumbered 7/8/9, ids untouched so old completed lists
  stay valid.
- **Display** — arena plaque reads `L2 · W3/10`; next-augment note reads
  `W10/10 (L1)`. New globals: `wavesPerLevel` (10), `chapterBossHpMult` (1.75).
- **Curves deliberately not touched** — the deck's `hpScale` 1.35-1.42 and
  renown 1.6/10-waves already follow the exponential-cost rule; the level
  system adds structure and celebration, not new math.
- Sources consulted: RPG-Tree, tree-game, pokeclicker (region/badge gating →
  the level gate table), Prestige Tree (layer resets → chapters as level
  boundaries). gamedeveloper.com "Math of Idle Games Part I" 403'd on fetch;
  its exponential-cost principle is applied from the well-known series rule.
- Verified end-to-end: 14/14 script blocks parse; live play wave 1→9→10→ding:
  plaque `L1 · W9/10`, boss `☠️ Cinder Imp` at exactly 1035×1.75 = 1811 HP;
  kill → wave 11, +146 gold (30 ding + gx wave-10 bounty), banner "You are
  now Level 2", plaque `L2 · W1/10`, gates dev+tslots fire at 11, roadmap
  "Next: Blackjack · L2 W3/10 (2 to go)"; save→reload restores Level 2 with
  no migration; zero console errors throughout.

## v26.12.22-W-4 — 2026-12-22

**Docs batch — Guide & tutorial brought fully up to date.** A line-by-line audit
of the Adventurer's Field Guide and the 7 tutorial steps against the live game
found four stale numbers, two whole systems with zero guide coverage, and one
tutorial step that had never fired. All fixed; nothing removed.

Build: `index v26.12.22-W-4.html` (7,215,009 bytes, sha256 `963fd451c3d345c5…`).
Patch: `critical_elements_v26.12.22.patch` (200,702 bytes, 2,650 lines, 44 hunks,
sha256 `aa4a82e6c7c6cf5c…`), chain `v26.12.22-5 → W-4`; dry-run and
byte-identical apply-check both pass.

- **Stale numbers corrected** — §1 crit damage "5x base" → 3x (the actual
  `critMultiplier` global); §4 DM encounters "every 35 seconds" → 50s (the
  actual `encounterIntervalSec`); §5 reroll cost "💧 Water + 💖 Heart" →
  water-only 200 (heart cost is deprecated); §10 Pawn Shop stock "every 8
  hours at ~1.5x" → every 2 minutes at 1.5–2x, plus the previously-undocumented
  Pawn-Shop-owner sell bonus (+4% of sell value per wing level, in the item's
  element). §1/§2 now point at the W-3 lifetime stats (wallet hover, Trophy
  Room). The guide's subtitle was still the launch-era text — it now names the
  full late game (four tavern games, Guild Tavern, guild wars, Trophy Room).
- **§12 Your Guild Tavern added** (gated `gt` = you own one, purchase-based
  earned-style teaser) — the meta-economy: 6 ventures, 5 wings, offline gold
  across retirements, the 12 Tavern Relics (+4% gold each in the Guild House),
  upkeep via Mana Gear, guild quests.
- **§13 Guilds at War added** (gated `gw` = best wave 15, the same moment the
  W-1 boot note wakes the Grove) — reputation, alliances with 60/40 paid
  assists, raids that steal gold/mana/items/gear and are reclaimed by raiding
  back, buy-a-bar with Auto Gold Delivery at Guild Hall lv 4, per-guild
  profiles and lore.
- **Tutorial: `step_saves` wired** — it was defined in the original build with
  no trigger site (dead code); `openSaveModal()` and `openDevModal()` now both
  call it, so the Settings/Dev DB tip fires the first time either is opened.
- **Tutorial step 8 "Guilds at War" added** — introduces the late game in one
  popup and fires exactly once at the gw unlock (best wave 15) via a
  `gwTipped` flag in `prestige.ux` that survives saves; veterans past wave 15
  get it on their first tick after updating, never again.
- Verified in-browser: fresh save shows 13 guide sections with correct teasers;
  wave-15 opens §13 and fires "Tip 8 / 8" once; owning a Guild Tavern opens
  §12; opening Settings fires step_saves; 14/14 script blocks parse; zero
  console errors.

## v26.12.22-W-3 — 2026-12-22

**IGM alignment batch — a full pass over every section of the Orteil handbook**
(same source: https://orteil.dashnet.org/igm/help.html). The audit found one Thing
type the game had zero of: achievements. Everything else the guide prescribes was
already present or is engine grammar that doesn't port — both are itemized below.

Build: `index v26.12.22-W-3.html` (7,201,142 bytes, sha256 `81a835adfadc6be4…`).
Patch: `critical_elements_v26.12.22.patch` (184,544 bytes, 2,530 lines, 43 hunks,
sha256 `8143a40891368c66…`), chain `v26.12.22-5 → W-3` (covers -6, W-1, W-2, W-3);
dry-run and byte-identical apply-check both pass.

- **Trophy Room (achievements)** — 22 trophies in 5 families (dice history, waves
  & prestige, resources, gambling, world/social), each an IGM-style `req:` predicate
  reading live state. Earned forever (persisted in `prestige.ux.trophies`, survives
  Retire); toast + combat log announce each; every unearned trophy shows a live
  progress line ("100 lifetime Natural 20s — 30/100 (30%)") with lit/due/locked
  card states. Purely cosmetic by design — no trophy changes any game number.
  The sheet panel is hidden until the first trophy is earned, and it never appears
  in the roadmap pill (surprise, not a chore). Guide section 11 documents it,
  gated the same way.
- **IGM `show earned` / `show max` for resources** — `state.lifetime` now tracks
  per-element `manaEarned` + `manaPeak` through the single `addMana` choke point,
  plus `nat20`/`crits`/`fumbles` dice history through the manual-click crit and
  fumble branches (a literal Nat 20 counts separately from a guaranteed crit).
  Wallet pill tooltips append "📊 Lifetime earned" and "📈 All-time peak" per
  element. Travels in the save (`buildSavePayload` + `applySavePayload` merge
  that fills old saves with a fresh block) and survives Retire untouched.
- **Verified end-to-end in-browser**: fresh init (water earned 2.02 within seconds
  of passive play); 30 real clicks → 2 crits + 2 Nat 20s + 1 fumble counted;
  save → `decodeSaveFromBase64` → `applySavePayload` round-trip restored
  nat20/fumbles/earned/peak and all 14 trophies exactly; 22 cards render with
  progress lines; zero console errors.

### IGM handbook sections — coverage after this batch
- **Already in the game before W-3** (verified, no port needed): building
  sell/refund (units refund a share of last cost in the same elements), cost
  increase per purchase (1.16–1.19 per unit tier), items with per-instance
  properties (quest items + pawn shop exceed IGM's 100-cap model), shinies (the
  golden d20: random spawn 60–90s, 9s duration, click reward, Fortune's Favor
  doubling frequency), resource production per second (wallet + net-rate pills),
  toast discipline + log (W-2), progressive req: gates + roadmap (W-1/W-2 UL
  system), settings (W-1 settings rebuild).
- **Engine grammar, not design guidance** (no port applicable): text-effect tags,
  expressions, Includes, Templates, `bigButton hasFlares` classes, bulk-buy
  keyboard shortcuts — their spirit already lives in the Guide's formatting and
  the tavern's x1/x10/x25/Max buttons.

## v26.12.22-W-2 — 2026-12-22

**Onboarding/flow batch, guided by the Orteil IGM handbook** (source:
https://orteil.dashnet.org/igm/help.html). Tester feedback: "a lot to look at and
understand", but they want every feature kept — so every change below defers
information; none removes it.

Build: `index v26.12.22-W-2.html` (7,186,742 bytes, sha256 `fd4a37a31b7d1d1d…`).
Patch: `critical_elements_v26.12.22.patch` (163,377 bytes, 2,241 lines, 32 hunks,
sha256 `22309fcd8da2f51a…`), chain `v26.12.22-5 → W-2` (covers -6, W-1 and W-2);
dry-run and byte-identical apply-check both pass.

- **Toast discipline** (IGM: small toasts, seconds of linger): the toast feed is now
  capped at 4 live toasts (oldest drops first) and an identical message inside 1.2s
  dedupes instead of stacking a wall. Fumble toasts are exempt from both rules —
  the villain's evil laugh still needs its 5+ pile-up.
- **Unlocks are logged** (IGM: a Log box is the player's persistent wire): every 🔓
  unlock also lands in the combat log with the best wave that earned it, so a
  mid-fight player who misses the 2.4s toast still has the record.
- **Roadmap pill** (IGM: req gates should be legible): the arena toolbar now shows
  "🔒 Next: 🎰 Slot Machine · Wave 10 (4 to go)" — computed live from the game's own
  UL table, answering "what's coming next?" at a glance. Reads "✅ Everything
  unlocked" on a veteran save.
- **Progressive Field Guide** (IGM: don't teach the whole engine on day one): guide
  sections for not-yet-unlocked systems collapse to a one-line teaser
  ("🔒 Unlocks at Wave 12 — fills in when you get there"); section 8's per-game
  bullets appear only after that game is unlocked. A veteran save sees the full
  guide instantly. Verified in-browser at fresh state, mid-game, and wave 30.
- **Two content corrections**: tutorial step 7 claimed "Wave 15" — the Prestige
  button actually reveals at best wave 25 and retiring needs Wave 50 (fixed); the
  day-one Grove/world-expansion log paragraph now waits until best wave 10 (one
  wave-set before guild encounters start at 15) instead of front-loading lore a
  new player cannot use.

### Verification for this entry
- 14/14 script blocks parse (`node --check`); browser load with zero page errors.
- Live tests: 6 rapid toasts → 4 on screen; 3 identical toasts → 1 (dedupe); 6
  fumble toasts → all 6 survive (exemption); roadmap reads "Next: Stats · Wave 2
  (1 to go)" fresh and "✅ Everything unlocked" at wave 30; gated guide sections
  show teasers fresh and full content at wave 30; Grove note deferred on fresh
  save and fired once best wave hit 10; all 6 tavern tabs, 10 guide sections and
  31 guide bullets intact (no feature loss).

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
