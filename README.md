<img width="1254" height="1254" alt="Critical Elements_ Tavern   Tyrants Cover" src="https://github.com/user-attachments/assets/2f99539a-0d01-486e-8c55-f44e67ee68a9" />
# Critical Elements: Tavern & Tyrants — Complete Game Bible

*A D&D-themed idle clicker roguelite. Roll the d20, slay monsters, brew elemental mana, survive the Dungeon Master's encounters, gamble at the tavern, and retire to build a guild empire.*

**Game version:** see [`version.txt`](version.txt) · **Platform:** Single-file HTML (installable PWA, offline-capable)

## GAME SCREENSHOTS

The interface grows as new systems unlock. This first-run view shows the combat arena, resource wallet, header, and session controls; the Grove map screenshot shows the later raid interface.

![Full first-run game interface, including the combat arena, header, mana wallet, and footer controls](docs/screenshots/main-interface.png)

<table>
  <tr>
    <th>Header and quick actions</th>
    <th>Combat arena</th>
  </tr>
  <tr>
    <td><img src="docs/screenshots/header-controls.png" alt="Game title, guide, save, database, tutorial, and audio controls" width="100%"></td>
    <td><img src="docs/screenshots/combat-arena.png" alt="Goblin combat arena with wave, health bar, and quick bet" width="100%"></td>
  </tr>
  <tr>
    <th>Mana wallet</th>
    <th>Session controls and credits</th>
  </tr>
  <tr>
    <td><img src="docs/screenshots/mana-wallet.png" alt="Docked mana wallet showing the starting Fire resource" width="100%"></td>
    <td><img src="docs/screenshots/footer-controls.png" alt="Auto-save status, credits, guide, save, and settings controls" width="100%"></td>
  </tr>
</table>

![The Grove Adventure Map with raid sites, landmarks, and map controls](docs/screenshots/raid-map.png)

---
- Game Project [Critical Elements: Tavern & Tyrants](https://github.com/Kn-weather/Tavern-Tyrants).
- Second Project- [Critical Elements: Rogue Tyrants](https://kn-weather.github.io/Rogue-Tyrants).
-  Critical Elements: Rogue Tyrants Repo [Critical Elements: Rogue Tyrants](https://github.com/Kn-weather/Rogue-Tyrants).
## TABLE OF CONTENTS

1. [Core Combat Loop](#1-core-combat-loop)
2. [The 5 Elemental Mana System](#2-the-5-elemental-mana-system)
3. [D&D Attributes & Stats](#3-dd-attributes--stats)
4. [Party Hirelings & Gear](#4-party-hirelings--gear)
5. [Dungeon Master Encounters](#5-dungeon-master-encounters)
6. [TFT-Style Augment Drafts](#6-tft-style-augment-drafts)
7. [Quest Items & Pawn Shop](#7-quest-items--pawn-shop)
8. [The Lucky d20 Tavern (Gambling)](#8-the-lucky-d20-tavern-gambling)
9. [Gold Coins Economy](#9-gold-coins-economy)
10. [Wandering Golden d20](#10-wandering-golden-d20)
11. [Win Buffs & Subterfuge](#11-win-buffs--subterfuge)
12. [Prestige & Skill Tree](#12-prestige--skill-tree)
13. [Guild Tavern (Meta-Progression)](#13-guild-tavern-meta-progression)
14. [Progressive Unlock Schedule](#14-progressive-unlock-schedule)
15. [Intended Progression Line](#15-intended-progression-line)
16. [Dev DB & Save System](#16-dev-db--save-system)
17. [PWA & Accessibility](#17-pwa--accessibility)
18. [The Grove Adventure Map & Guild Expeditions](#18-the-grove-adventure-map-and-guild-expeditions)

---

## 1. CORE COMBAT LOOP

The heart of the game is clicking the monster card in the left arena panel.

### d20 Attack Rolls
Each click rolls a 20-sided die:
- **Normal hit (2–19):** Deals click damage (base 2 + STR modifier). Earns 🔥 Fire Mana.
- **Natural 20 (Critical Hit):** 5% base chance. Deals 5× multiplied damage, triggers screen shake, grants bonus Fire Mana, and may trigger augment effects (Fireball, Heart drain, etc.).
- **Natural 1 (Critical Fumble):** Briefly tangles your weapon (0.9s stun). Resets click combo. Mitigated by CON stat, Halfling Luck augment, Evasion augment, or Lucky Soul perk.

### Click Combos
Clicking steadily (within a time window) builds a combo streak:
- Every **4 consecutive hits** generates 🌪️ Wind Mana.
- Combo resets on fumble or pause (unless Steady Hands augment).
- Higher combos = more Wind Mana per tick.

### Monster HP & Waves
- Each monster has HP that scales with wave number (base HP × 1.35^wave).
- Slaying a monster advances the wave counter by 1.
- Every 5th wave is a **Boss Wave** — tougher monster, drops Gold Coins, triggers Augment Draft.
- 8 monster types cycle: Goblin, Imp, Slime, Harpy, Mimic, Owlbear, Beholder, Dragon.

### Combat Feedback
- Floating damage numbers with critical/fumble animations
- Screen shake on crits
- HP bar with ghost trail (shows damage recently taken)
- Active effects bar (shows temporary buffs/curses)
- Arena stage glow tinted by monster's element

---

## 2. THE 5 ELEMENTAL MANA SYSTEM

All upgrades, hirelings, and augments cost hybrid elemental mana. The five pools are:

| Element | Emoji | How Earned | Primary Use |
|---------|-------|-----------|-------------|
| **Fire** | 🔥 | Manual clicks & Critical Hits | Weapons, offensive units, rerolling |
| **Water** | 💧 | Passive regen every second | Arcane upgrades, augment rerolls |
| **Earth** | ⛰️ | Slaying monsters & clearing waves | Frontline defenders, armor, STR upgrades |
| **Wind** | 🌪️ | Click combo streaks (every 4 hits) | Speed upgrades, agile units, DEX upgrades |
| **Heart** | 💖 | Dungeon Master encounters | Advantage rolls, augments, CHA upgrades |

### Mana Wallet
- **HUD bar (top):** Shows all 5 mana types + rates (+/sec). Progressively unlocks (fire at start, earth at wave 2, water at wave 3, wind/heart at wave 4).
- **Floating wallet (right side):** Always-visible draggable pill container. Shows Gold Coins (🪙) when unlocked.
- **Mana breakdown tooltip:** Hover any element to see current amount, generation sources, and net rate after party upkeep.

### Mana Upkeep
- Elemental hirelings drain their element each second.
- If a pool hits 0, those hirelings drop to 30% DPS (⚠️ Low badge).
- Buy Mana Gear (with Gold) to add permanent mana/sec and cover negative net rates.

---

## 3. D&D ATTRIBUTES & STATS

Four core attributes start at 10 and can be upgraded to 20 (D&D Ability Score Improvement style):

| Stat | Effect | Upgrade Cost |
|------|--------|-------------|
| **STR** | +1 click damage per point; boosts Athletics checks | Earth + Fire |
| **DEX** | Widens crit range (19–20 at high DEX); boosts party speed | Wind |
| **CON** | Shortens fumble stun; boosts Earth drop amounts | Water + Earth |
| **CHA** | Discounts shop prices; increases Heart rewards | Water + Heart |

### Stat Modifiers
Each stat has a modifier = `(score - 10) / 2` (rounded down). Modifiers affect:
- Click damage (STR)
- Crit threshold (DEX — every 2 DEX above 10 lowers crit threshold by 1)
- Fumble mitigation (CON)
- Shop discounts (CHA — up to 35% off)
- DM encounter roll bonuses (stat-based checks)

### Character Sheet (right panel)
Progressive sections unlock:
- **Attributes:** 4 stat boxes with scores and modifiers
- **Active Augments:** Scrollable list of drafted augment chips (unlocks wave 6)
- **Quest Items:** Scrollable grid of inventory items (unlocks wave 4)

---

## 4. PARTY HIRELINGS & GEAR

Accessed via the 🍻 Tavern → ⚔️ Hirelings & Gear tab (unlocks wave 2).

### Party Hirelings (7 types)
Each deals automatic Damage Per Second (DPS) and may generate passive mana:

| Unit | Emoji | Element | Base DPS | Special |
|------|-------|---------|----------|---------|
| Tavern Squire | 🗡️ | Earth | 2 | Cheap starter, steady swings |
| Zephyr Rogue | 🥷 | Wind | 5 | Fast attacks (2.2/sec), generates Wind combo energy |
| Ember Pyromancer | 🧙‍♂️ | Fire | 14 | Heavy firebolts, slow (0.8/sec) |
| Tidecaller Cleric | 🧜‍♀️ | Water | 14 | Channels Water mana every second |
| College of Lore Bard | 🪕 | Heart | 16 | Inspires party, generates Heart mana |
| Oath of Ancients Paladin | 🛡️ | Earth | 55 | 5-color champion, hybrid cost |
| Circle of Life Druid | 🌿 | Heart | 0 (healer) | Generates +0.5 Heart/sec per druid |

### Buy Multipliers
- x1, x10, x25, or Max — purchase hirelings in bulk.
- Cost scales exponentially (1.18×–1.28× per purchase).

### Gear & Stats Tab (unlocks wave 3)
- **ASI Upgrades:** +1 to STR/DEX/CON/CHA (cost scales 1.45×)
- **Leyline Conduit:** +1.5 passive Water Mana/sec per level
- **Mana Gear (levels 11–20):** Bought with Gold Coins, adds permanent mana generation to fix negative upkeep

---

## 5. DUNGEON MASTER ENCOUNTERS

The center panel (unlocks wave 4). Every 50 seconds (or via "Seek Adventure Now" button), the DM presents a roleplay encounter.

### How It Works
1. An encounter card appears with a title, prompt, and two stat-based choices.
2. Each choice shows the stat used and the DC (Difficulty Class): e.g., `[DEX +2] vs DC 13`.
3. Toggle **💖 Heroic Advantage** (costs 10 Heart Mana) to roll 2d20 and keep the higher die.
4. Roll an animated d20 with breakdown: `d20(14) + DEX(+2) = 16 vs DC 13 → SUCCESS!`
5. **Success:** Heart Mana reward + temporary damage multiplier buff (1.75×–2.2× for 20–30 sec) + quest item.
6. **Failure:** Reduced reward, no buff.

### 4 Encounter Types
| Encounter | Stats | DC Range | Reward |
|-----------|-------|----------|--------|
| The Sleeping Beholder's Vault | DEX or STR | 13–16 | 14 Heart, 2× dmg 25s |
| Obelisk of Five Winds | CON or CHA | 12–14 | 12 Heart, 1.75× dmg 30s |
| Crossroads Ambush | CHA or STR | 13–14 | 12 Heart, 1.8× dmg 25s |
| Bottled Tempest Djinn | DEX or CHA | 12–14 | 15 Heart, 2.2× dmg 20s |

### Quest Item Drops
Each encounter choice drops a specific quest item (different items for each path), encouraging replay.

---

## 6. TFT-STYLE AUGMENT DRAFTS

Every 5 waves (wave 5, 10, 15, ...), an **Eldritch Boon Draft** unlocks (unlocks permanently at wave 6).

### How It Works
1. A modal appears with 3 augment cards face-up.
2. Each card has a tier (Iron / Gold / Prismatic), name, effect, and elemental cost.
3. Buy **1 of 3** with elemental mana — the other 2 lock out until the next draft round.
4. **Reroll** (costs Water mana) to get 3 new offerings.
5. Drafts auto-open when available (can be closed and reopened later).

### 22 Augments by Tier

**Iron (common):** Dual Wielder, Silver Tongue, Great Weapon Cleave, Grand Bardic Finale, Savage Attacker, Elemental Piercer, Keen Mind, Steady Hands

**Gold (rare):** Assassinate: Sneak Attack, Halfling Luck, Wild Magic Surge, Tavern Brawler, Loaded d20, Evasion, Vampiric Essence, Necromancy 101, Fortune's Favor

**Prismatic (legendary):** Action Economy Broken (2× party speed), Pact of the Archfiend (15× crits), Chromatic Convergence (+2 all elements/sec), Deck of Many Things (3 free Gold augments), Multiclass Madness (doubles all augment values)

### Augment Effects
Augments modify nearly every aspect of the game:
- Click damage (Dual Wielder, Savage Attacker)
- Critical hits (Sneak Attack every 5th click, Mega Crit, Crit Fireball)
- Fumble mitigation (Halfling Luck, Evasion, Steady Hands)
- Party bonuses (Action Economy, Tavern Brawler STR→DPS)
- Mana generation (Chromatic Convergence, Elemental Piercer, Grand Bardic)
- DM encounters (Loaded d20 +4, Keen Mind +1 per augment)
- Golden d20 (Fortune's Favor 2× frequency)

---

## 7. QUEST ITEMS & PAWN SHOP

### Quest Items (12 total, 4 rarities)
Earned by succeeding at DM encounters. Each gives a passive buff while in inventory:

| Rarity | Items | Effect Range |
|--------|-------|-------------|
| Common | Goblin's Lucky Coin | +15% Earth drops |
| Uncommon | Wind Spirit Feather, Ancient Rune Stone, Silver Tongue Ring, Rogue's Dagger | +1 crit range, +15% mana gen, -10% shop costs, +3 click dmg |
| Rare | Dragon Scale Fragment, Mana Crystal, Shadow Cloak, Warrior's Medal | +4 click dmg, +25% mana gen, +25% fumble dodge, +15% all dmg |
| Epic | Phoenix Ember, Beholder's Eye Shard, Titan's Belt | +1× crit mult, +3 DM bonus, +30% party DPS |

### Pawn Shop (unlocks wave 6)
- **Sell items** for their element's mana value.
- **Rotating stock:** 3–4 random items refresh every 8 hours (priced ~1.5× sell value).
- **Buy items** you want to keep for their buffs, or sell duplicates for quick mana.
- **Force refresh** with Water mana or Gold (Pawn Shop wing reduces cost).
- **Black Market** (unlocks with prestige perk): Transmute mana types at a loss (e.g., 30 Fire → 20 Water).

---

## 8. THE LUCKY d20 TAVERN (GAMBLING)

The 🍻 Tavern modal (unlocks wave 2) has 6 tabs, each progressively unlocking:

### 🎰 Slot Machine (wave 10)
- Bet any element, spin a 3×3 grid with **5 paylines** (3 rows + 2 diagonals).
- 7 D&D symbols: 🍻🛡️⚔️💎💀👁️🐉 + 🎲 Wild d20.
- Match 3 on any line for multipliers (up to 50×).
- 3 Wilds = **Natural 20 Jackpot** (100×).
- Multiple winning lines stack payouts.

### 🃏 Blackjack (wave 12)
- Play against the Tavern Keeper.
- Standard rules: closer to 21 without busting wins.
- Blackjack pays 3:2.
- Actions: Hit, Stand, Double Down.
- D&D-themed suits: ♥ Blood, ♦ Crystal, ♣ Mace, ♠ Skull.

### 🎲 D20 Duel (wave 14)
- Roll d20s head-to-head against the Keeper. 4 modes:
  - **Classic:** 2d20, highest total wins 2×.
  - **Triple Threat:** 3d20, nat 20s re-roll and add.
  - **High Stakes:** Nat 20 pays 10×, 40+ total pays 3×, Keeper wins ties.
  - **Cursed Dice:** Drop your highest die — brutal but pays 4× if you win.

### 📈 Fighter Market (wave 18)
- Trade 20 tavern brawlers like stocks.
- Each fighter has a rank (#1 champion = pricey & stable, #20 underdog = cheap & wild).
- Prices tick every 4 seconds based on brawl wins/losses, win streaks (momentum 🔥), and rank shifts.
- Buy low, sell high — track portfolio P&L live.
- Holding shares gives a **Sponsor damage aura**.

### 💰 Pawn Shop (wave 6)
See [Quest Items & Pawn Shop](#7-quest-items--pawn-shop) above.

### 🕶️ Subterfuge (wave 22)
- Per-run cheats bought with elemental mana (reset on Retire).
- **Scry the Shoe:** See the next 3 blackjack cards.
- **Weighted Fate:** Bias slot reels toward matching symbols.
- **Bane of the Keeper:** Reduce Tavern Keeper's blackjack advantage.
- **Glamour the Bust:** Prevent busting on 22+ in blackjack (one use).
- **Purify the Curse:** Remove the Cursed Dice penalty for one game.
- **Fix the Brawl:** Guarantee a Fighter Market win on your held shares.
- Permanent help available via Prestige tree (Sleight of Hand, Card Shark's Instinct).

### Tavern Header Stats
Tracks lifetime: total wagered, total won, biggest win, spins, blackjack hands/wins, dice games/wins, market trades, market profit.

---

## 9. GOLD COINS ECONOMY

🪙 Gold Coins are a secondary currency that bridges the main game and the tavern/meta layers.

### Sources
- **Boss drops:** Every 5th wave (boss wave) drops Gold.
- **Tavern winnings:** All gambling payouts are in Gold.
- **Boss Bounty:** A DM check appears on each boss wave — pass for bonus Gold.
- **Guild Tavern:** Passive Gold/sec from ventures (after retirement).

### Uses
- **Gear levels 11–20:** High-tier Mana Gear costs Gold.
- **Pawn Shop:** Buy items, refresh stock with Gold.
- **Guild Tavern:** Buy ventures, wings, hire guild members.

### Vault Perk
Gold resets on Retire — unless you own the **Vault of the High Roller** prestige perk, which carries a percentage over.

---

## 10. WANDERING GOLDEN d20

Every 60–90 seconds, a glowing golden d20 drifts across the screen for **9 seconds**. Click it before it vanishes to trigger a random buff:

| Buff | Effect | Duration |
|------|--------|----------|
| Mana Burst | +60–120 of a random element | Instant |
| Click Frenzy | 7× click damage | 13s |
| Crit Storm | Every click is a guaranteed Critical Hit | 10s |
| Mana Surge | 5× all mana gains | 18s |
| Party Rally | 3× party DPS | 15s |
| Elemental Jackpot (rare) | +150 of ALL 5 elements | Instant |

**Fortune's Favor** augment (Gold tier) makes d20s spawn 2× more often and buffs last 50% longer.
**Golden Magnet** prestige perk makes them spawn 25% faster per rank; rank 2 auto-collects them.

---

## 11. WIN BUFFS & SUBTERFUGE

### Win Buffs (3 minutes each)
Winning at tavern games grants temporary combat buffs:
- **Slots win:** Frenzy (+50% click damage) for 3 min.
- **Blackjack win:** +2 crit range (crit on 18–20) for 3 min.
- **D20 Duel win:** +35% party speed + Tavern Barrage for 3 min.
- **Fighter Market:** Holding shares gives a Sponsor damage aura (active while shares held).

### Stuck on a Wave?
The Tavern button pulses and offers a **1-Click Quick Bet** — gamble for a chance at a buff to push through.

---

## 12. PRESTIGE & SKILL TREE

### Retire to the Tavern
- **Unlock:** Wave 25 (originally 50, lowered for faster access).
- **Requirement:** Click 🏕️ Prestige button (footer or prestige modal).
- **Effect:** Resets wave, mana, stats, party, augments to level 1.
- **Reward:** Heroic Renown (1.6 per 10 best waves; Wave 50 = 8, Wave 90 = 14).

### 16 Permanent Skill Tree Perks
Bought with Renown, persist across ALL future retirements:

| Perk | Cost | Effect |
|------|------|--------|
| Quickdraw Strike | 2/rank (3 ranks) | +25% party speed per rank |
| Elemental Overflow | 2/rank (3 ranks) | +25 random mana per boss per rank |
| Golden Magnet | 3/rank (2 ranks) | d20s spawn 25% faster; R2 auto-collects |
| Overclocked d20 | 6 | +1 crit range; every 10th click is guaranteed crit |
| Chronomancer's Haste | 9 | DM encounters & pawn shop 35% faster |
| Tavern Owner | 3 | Start every campaign with +30 all mana + free Squire |
| Battle Hardened | 5 | +15% all damage permanently |
| Deep Wellspring | 5 | +2 Water/sec permanently |
| Loaded Dice | 6 | Min DM roll 5 (no Nat 1 auto-fails on checks) |
| Action Surge | 7 | Every 100 clicks → 5s Frenzy (2× dmg & mana) |
| Lucky Soul | 8 | 50% chance to ignore combat fumbles |
| Veteran Commander | 8 | +25% party DPS permanently |
| Elemental Affinity | 10 | +20% all mana generation |
| Critical Ascendant | 12 | +1× crit multiplier permanently |
| Black Market Access | 10 | Unlocks alchemy transmutation |
| Renown Mastery | 15 | +50% Renown gained on retire (snowball loop) |

### Renown Mastery Snowball
The key meta-progression loop: own Renown Mastery → earn 50% more Renown per retire → buy more perks → progress further → earn even more Renown → repeat.

---

## 13. GUILD TAVERN (META-PROGRESSION)

Unlocks in the Prestige modal after your **1st retirement** (or by buying a Guild Tavern with Gold).

### Overview
Your own tavern earns 🪙 Gold every second across retirements, **even while the game is closed** (offline income, up to 8 hours base, +2h per Tavern level).

### Ventures (passive Gold/sec, cost mana upkeep)
| Venture | Emoji | Tavern Lv Req | Effect |
|---------|-------|---------------|--------|
| Taproom | 🍺 | 1 | Alcohol sales (Water upkeep) |
| Rigged Slots | 🎰 | 2 | Gambling profits (Wind upkeep) |
| Marked Cards | 🃏 | 3 | Gambling profits (Earth upkeep) |
| Loaded Dice | 🎲 | 4 | Gambling profits (Fire upkeep) |
| Fixed Fights | 🥊 | 5 | Underdog takes a dive (Fire upkeep) |
| Back Alley Dealings | 🌿 | 6 | Dreamleaf & moondust (Heart upkeep) |

### Wings (special buildings)
| Wing | Emoji | Tavern Lv Req | Effect |
|------|-------|---------------|--------|
| Guild Hall | 🏰 | 2 | Hire guilds for idle quests (real-time, even offline) |
| Guild House | 🏆 | 3 | Display trophies (+4% Gold each), expandable slots |
| Weapon & Armor Shop | ⚒️ | 3 | -3% gear costs per level (max -30%) |
| Pawn Shop | 💰 | 4 | -3.5% pawn prices, +4% sell value, faster restock |

### Guild Hall & Quests
- Hire guild members: Fighter (⚔️ power), Rogue (🗡️ +8% gold), Cleric (✨ -3% quest time), Mage (🔮 +10% mana).
- Send guilds on quests (real-time duration: 1 min to 8 hours).
- Quests run even while the game is closed.
- Auto-repeat at Guild Hall Lv 3.
- Each party out costs ⛰️ Earth upkeep.

### Guild House & Trophies
- 12 trophies earned by milestones (100 kills, 10 bosses, Wave 50, Wave 100, 10k clicks, retire 1/10 times, venture levels, guild quests, gold earned).
- Each displayed trophy = +4% Tavern Gold.
- Click trophy slots to cycle which trophies are displayed.

### Legend Multiplier
- +12% per retirement to all Tavern income.
- +2% × √(best wave) additional multiplier.
- ×4% per displayed trophy.

### Offline Income
- Base 60% efficiency, 8 hour cap.
- +4% efficiency and +2h cap per Tavern level.
- Returns a summary toast on load: "Your Tavern earned +X 🪙 while you were away."

### Strongroom
- Keeps a % of your Gold on Retire (5% per Tavern level, max 40%).

---

## 14. PROGRESSIVE UNLOCK SCHEDULE

The game starts with **only the basic fight** and progressively unlocks features as you clear waves:

| Wave | Unlocks |
|------|---------|
| **1** | Combat arena (monster, HP bar, click damage, 🔥 Fire Mana) |
| **2** | 📜 Combat Log, 🍻 Tavern button, ⛰️ Earth Mana, Crit stats strip, Session stats |
| **3** | 💧 Water Mana, ⚙️ Gear & Stats tab, 📋 Character Sheet |
| **4** | 🎲 DM's Table, 🌪️ Wind Mana, 💖 Heart Mana, 🎁 Quest Items panel |
| **6** | ✨ Augments, 🪙 Gold Coins, Mana Gear tab, 💰 Pawn Shop (after Wave 5 boss) |
| **10** | 🗄️ Dev DB, 🎰 Slot Machine |
| **12** | 🃏 Blackjack |
| **14** | 🎲 D20 Duel |
| **18** | 📈 Fighter Market |
| **22** | 🕶️ Subterfuge tab |
| **25** | 🏕️ Prestige (Retire) and the 🗺️ Adventure Map |

Unlock flags are **permanent** — once unlocked, they stay unlocked across retirements (tracked by `bestWave`).

---

## 15. INTENDED PROGRESSION LINE

### Phase 1: The Clicker (Waves 1–5)
1. **Wave 1:** Click the monster. Earn 🔥 Fire Mana. Learn the d20 system (crits, fumbles, combos). Only the combat arena is visible.
2. **Wave 2:** Unlock the 🍻 Tavern. Recruit your first Tavern Squire (auto-DPS). See ⛰️ Earth Mana and the Combat Log. Buy STR upgrades.
3. **Wave 3:** Unlock the Character Sheet. Upgrade DEX/CON/CHA. See 💧 Water Mana (passive regen). Switch to Gear & Stats tab.
4. **Wave 4:** Unlock the DM's Table. Do your first skill check. Earn 💖 Heart Mana and 🌪️ Wind Mana (from combos). Get your first quest item.
5. **Wave 5 (Boss):** Slay the first boss. **Augment Draft triggers** — pick your first augment. Gold Coins appear.

### Phase 2: The Idle Builder (Waves 6–24)
6. **Waves 6–9:** Build a party (Rogues for Wind, Pyros for Fire, Clerics for Water). Do DM encounters on cooldown. Manage mana upkeep. Buy gear upgrades. Gamble at the Pawn Shop.
7. **Wave 10:** Unlock the Slot Machine and Dev DB. Try gambling for win buffs (Frenzy, +crit range). Tweak game numbers in the Dev DB if desired.
8. **Wave 12:** Unlock Blackjack. Learn card counting (Card Shark's Instinct perk later).
9. **Wave 14:** Unlock D20 Duel. Try High Stakes and Cursed Dice modes.
10. **Wave 18:** Unlock the Fighter Market. Trade fighters like stocks for Gold profit.
11. **Wave 22:** Unlock Subterfuge. Buy per-run cheats to push through tough waves.
12. **Throughout:** Draft augments every 5 waves. Collect all 12 quest items. Click golden d20s. Build combo streaks.

### Phase 3: The Prestige Loop (Wave 25+)
13. **Wave 25:** Unlock Prestige. Retire for the first time. Earn ~4 Renown.
14. **Post-Retire 1:** Spend Renown on Quickdraw Strike (faster waves) and Tavern Owner (start bonus). The Skill Tree stays open — buy perks, then press "Start Wave 1."
15. **Post-Retire 2–3:** Buy Battle Hardened, Deep Wellspring, Overclocked d20. Each retirement is faster than the last thanks to permanent perks.
16. **After 1st Retirement:** Unlock the **Guild Tavern** tab. Buy a Guild Tavern with Gold. Start passive Gold income. Build ventures, wings, guild halls.

### Phase 4: The Guild Empire (Multiple Retirements)
17. **Build the Guild Tavern:** Taproom → Rigged Slots → Marked Cards → Loaded Dice → Fixed Fights → Back Alley Dealings. Each venture adds Gold/sec.
18. **Guild Hall:** Hire guild members, send them on real-time quests (run while you sleep). Auto-repeat at Hall Lv 3.
19. **Guild House:** Display trophies for +4% Gold each. Collect all 12.
20. **Wings:** Build Weapon & Armor Shop (-30% gear costs) and Pawn Shop (cheaper prices, better sells).
21. **Snowball:** Buy Renown Mastery (+50% Renown). Each retirement earns more. Push to Wave 50, 75, 100+. Legend multiplier grows (+12% per retirement).

### Phase 5: End Game (Wave 50+)
22. **Wave 50+:** Push for higher waves with fully loaded perks, augments, and guild income.
23. **Collect everything:** All 22 augments, all 12 quest items, all 16 perks maxed, all 12 trophies.
24. **Optimize:** Fine-tune your build in the Dev DB. Perfect your gambling strategy. Max out the Guild Tavern (Lv 8, all ventures Lv 100+).
25. **The Long Game:** The game has no hard end — waves scale infinitely. The goal is optimization, collection, and pushing your best wave higher with each retirement.

---

## 16. DEV DB & SAVE SYSTEM

### Dev DB (unlocks wave 10)
A live spreadsheet editor accessible from the header. Edit any game data:
- **Globals:** Base click damage, crit multiplier, wave scaling, encounter timers, costs.
- **Monsters:** Name, emoji, element, HP, drop amounts.
- **Units:** DPS, costs, descriptions.
- **Upgrades:** Stat bonuses, costs.
- **Augments:** Effects, costs, tiers.
- **Encounters:** Titles, prompts, DCs, rewards.
- **Prestige Perks:** Costs, effects, max ranks.
- **Quest Items:** Effects, sell values.
- **Golden D20 Buffs:** Weights, durations.
- **Alchemy Recipes:** Input/output amounts.

Features: Add rows, export/import DB JSON, reset to defaults. Cheat buttons: +500 all mana, +20 renown, force DM event, force augment draft.

### Save System
- **Auto-save:** Every 10 seconds to localStorage.
- **Save string:** Base64-encoded UTF-8 JSON (Cookie Clicker style). Copy/paste to transfer saves.
- **File backup:** Download `.sav` file. Upload via file picker.
- **Hard reset:** Two-step confirmation. Wipes save, prestige, perks, Dev DB edits.

### Save Payload
Contains: state (mana, wave, stats, units, upgrades, augments, prestige, tavern stats, market, golden d20, inventory, shop stock, alchemy recipes, active buffs) + full game DB.

---

## 17. PWA & ACCESSIBILITY

### Installable PWA
- **Standalone app:** Install from Chrome ("Install app") — runs in its own window.
- **Offline play:** Service worker (`sw.js`) caches the page. Game runs without internet.
- **Manifest:** Built dynamically from the page's own address, with embedded PNG icons (192px, 512px, maskable, monochrome).
- **Apple support:** `apple-mobile-web-app-capable`, custom title, apple-touch-icon.

### Visual Polish
- **Painted monster portraits:** Bust-style art with mask transitions, ground shadows, element-tinted stage glow.
- **Icon set:** game-icons.net (CC BY 3.0) — Lorc, Delapouite, Sbed, Skoll, DarkZaitzev. 90+ glyphs in an inline SVG sprite.
- **RPG HUD theme:** Glass panels, gold trim, parchment texture, candle-light ambient backdrop, noise grain.
- **Animations:** Dice tumble, crit flash, screen shake, floating damage numbers, card deal-in, golden d20 bob, ember motes.
- **Sound:** Looping tavern music (by spiderpig_20), volume control, mute toggle. SFX for clicks, crits, coins.

### Accessibility
- **Reduced motion:** `prefers-reduced-motion` support — animations shortened to 0.001s.
- **Focus styles:** Gold outline on all interactive elements.
- **Touch support:** Pointer-based drag for mana wallet, touch-friendly tap targets on mobile.
- **Responsive:** 3-column desktop → 2-column tablet → stacked phone layout. Fit-to-window shell on desktop (no page scroll).
- **Tutorial:** Non-intrusive step-by-step pop-ups (auto-close after 10s). Toggle on/off, replay from Step 1.

### Layout Modes
- **Desktop (1024px+):** Fixed-height shell — HUD + 3-column board (Arena | DM Table + Log | Character Sheet). No page scroll. Mana wallet docked as right rail.
- **Tablet (768–1023px):** 2-column (Arena | DM Table + Log) with Character Sheet strip below.
- **Phone (<768px):** Stacked, page scroll. Mana wallet becomes bottom strip. HUD wraps to multi-line.

---

## 18. THE GROVE ADVENTURE MAP AND GUILD EXPEDITIONS

The **Adventure Map** is a parchment-style map of the Grove, opened from the Prestige window. Raid sites are marked on the map and become available as your best wave reaches their requirement.

### Raid Sites
- Select a site to see its story, wave requirement, and rewards before embarking.
- First-time clears can grant random elemental mana, Gold Coins, Renown, and quest items.
- Raid clears and claimed rewards persist through retirements, so progress on the map is permanent.
- The map includes zoom controls, fit-to-view, drag-to-pan, scroll/pinch zoom, and a landmark toggle. Landmarks provide location information; raid markers show availability and clear status.

### Guild Expeditions
- A cleared raid site can be replayed as a repeatable Guild Expedition.
- Build a Guild Tavern with a Guild Hall and hire guild members, then dispatch from the raid details or the Guild Hall. Expedition time, power, and potential rewards are shown before dispatch.
- Expeditions continue while the game is closed. Guild power determines the payout chance, and the Guild Tavern's retirement/trophy bonuses increase Gold income.

---

*This guide describes the current game features. The version badge is maintained in [`version.txt`](version.txt); the game is a single self-contained HTML file with no build step.*
