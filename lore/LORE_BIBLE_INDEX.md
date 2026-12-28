# Fall of Ro'ak — Lore Bible Index & Status

> Project portability brief. Upload this file to a new Perplexity Space alongside the eleven numbered lore files. Reading this first will catch any new assistant up to where the project stands.

---

## Project at a glance

- **Title.** Fall of Ro'ak (working title).
- **Genre.** Story-driven fantasy auto-battler RPG.
- **Pitch.** Four heroes survive the burning of their village (Fernfield) and march east across the kingdom of Eadenreach to cut down Ro'ak, a half-orc warlord whose corrupting army threatens to swallow the world. The deeper truth: Ro'ak is the vessel of Noctheris, an old god in a cracked prison, using him to corrupt Halig from within. Killing Ro'ak is only the threshold of the real war.
- **Tone.** Grounded sword-and-sorcery, Witcher-adjacent. Medieval, lived-in, magic rare enough to feel wondrous and dangerous, dragons and old gods half-believed until they aren't.
- **Public GitHub repo.** https://github.com/jmcleod1208/fall-of-roak — lore, GDD, and the playable slice. Art direction is locked in `art/ART_DIRECTION.md`: anime production sheets, clean linework, cel color.

---

## The four heroes (party of four)

| Hero | Role | Notes |
|---|---|---|
| **Vallen Skye** | Sword-and-shield duelist / leader-figure | A Skye, not Valerian blood. House Valerian is extinct. |
| **Runlan Skye** | Ranger / bow / scout | Vallen's brother. Quiet, dry, observant. |
| **Calypsa Skye** | Water-mage / support | Born on the western coast (the Crystal Waters); cousin to the Skye brothers. |
| **Van de la Cruz** | Faith-caster / cleric of the Three | Outsider, scholar, the moral spine. Can sever Noctheris-tethers. |

The fourth party member is Van. The Skye family is the heart of the party.

---

## The antagonists

- **Ro'ak.** Half-orc warlord. The only Mother-given child ever to survive infancy and grow. Emerged from beneath Dreadvik in 499 AC. He is Noctheris's vessel.
- **Noctheris.** Old god in a cracked prison beneath the world. Speaks through Ro'ak. Reaches through her vessels. Wants out.
- **Drakhalion.** Old god, dragons' patron, watcher over Creator-made dragons of Halig. Native to the world.

### Ro'ak's four lieutenants — kill order

1. **Ser Kael Sunstrike** — Lieutenant I. Crownhaven Lord Commander, returned in scorched royal steel. Killed on the road past Greenwatch (Region 1).
2. **Seraphiel Moonwhisper** — Lieutenant II. Fallen elven Council member of Elenathir. Killed at the Cradle (Region 2). Dies for good.
3. **Vorthak the Crimson Destroyer** — Lieutenant III. Noctheris-made dragon (a purpose-built exception, NOT a Creator-native dragon). Killed on the Demesne Moors (Region 3).
4. **Durgan Cinderforge** — Lieutenant IV. The one dwarf who stayed below. Ancient, warm, insane, hostile. Reveres Noctheris. The hardest of the four. Killed at the Black Spires (Region 4).

---

## Locked lore conventions — DO NOT VIOLATE

1. **Spelling: Valerian (NOT Valerion).** User explicitly chose Valerian. All files are corrected.
2. **The Mothers wield no magic.** They are ordinary women who give their unborn children to Noctheris. They pay the price; Noctheris does the magic.
3. **Ro'ak is unique.** He is the ONLY Mother-given child to survive infancy and grow. Every other child the Mothers have offered Noctheris was consumed as a sacrifice. There are no other grown Mother-children walking Halig.
4. **Other vessels exist, but they are adult bargainers.** Seraphiel, the scattered Mother-cult witches, the wandering rite-workers who poison wells and bind strawmen — they are grown men and women who sold themselves to Noctheris later in life. They can channel her gift; she can reach through them; they serve in Ro'ak's army. But they were never her children. That word belongs to Ro'ak alone.
5. **Dragons are native Creator-made creatures of Halig.** Drakhalion watches over them. Aetherion (Old Forest, Region 2) is a Creator-native dragon. **Vorthak (Region 3) is the exception** — purpose-built by Noctheris. Dragons are exceedingly rare, always have been; most sleep in places no road reaches.
6. **Vallen is a Skye, not Valerian blood.** House Valerian is extinct.
7. **Crownhaven fell in Year 0 AC.** The current year is Year 500 AC. The game opens in spring of 500 AC; the endgame is winter 500 AC.
8. **No emojis. No italic markdown.** Bold and headers are fine.
9. **Art style is locked.** Anime production art, as written in `art/ART_DIRECTION.md`. Lore text still does not depend on any one generated picture.

---

## Working conventions — how the user and assistant collaborate

The user has established a strict numbered Q&A format. Follow it exactly.

1. **For any new section or design choice, the assistant presents numbered questions.** Plain numbered list. No complex selectable-answer UI blocks.
2. **The user answers with letters or short text** (e.g., "1a, 2b, 3 — keep it but rewrite, 4 confirmed").
3. **The assistant then drafts the full text inline in the chat — not a summary, not bullet highlights — the actual prose the user would read in the file.** The user has explicitly said: *"from now on show me the actual draft so i can read it."* Do not skip this step.
4. **The user reviews the inline draft and says "lock in"** when they're satisfied. Only then is the change committed.
5. **NEVER infer mechanics, systems, or lore from context.** The user said: *"don't do that again"* — always ask directly.
6. **After "lock in":** write the change to the appropriate `.md` file, present the updated file inline or as a download, and (if a GitHub repo is connected) commit + push and present the commit URL.
7. **If the user catches an error, acknowledge it and fix it before continuing.** Do not defend bad drafts.

---

## File map

| File | Status | Contents |
|---|---|---|
| `00_overview.md` | Done | Elevator pitch, logline, tone, scope, internal twist. |
| `01_world.md` | Done | Geography, climate, calendar, regions, peoples, magic at a glance. |
| `02_history.md` | Done | The Making → the Hollowing → the Founding → present (Year 500 AC). |
| `03_factions.md` | Done | 8 factions: House Valerian (fallen), the Crown remnants, Elenathir, Ro'ak's Host, the Mothers, etc. |
| `04_characters.md` | Done | 4 heroes, Ro'ak, Noctheris, the four lieutenants, Aetherion. |
| `05_locations.md` | Done | 10 places + map summary table. Includes Captain Aerinith at Greenwatch and Ser Eadric at the Cathedral chapel east of Crownhaven. **Mother's Hearth** is Ro'ak's throne hall at the Spires summit (Region 4 capstone). **The Pit of Noctheris** is her self-imposed prison-chamber directly beneath, reached through the shaft that opens when Ro'ak falls (Region 5 final battle). |
| `06_systems.md` | Done | Magic, faith, corruption, vessels, languages. Vessel-distinction lock is here. |
| `07_bestiary.md` | Regions 1–4 done. Region 5 opening locked; remaining entry pending. | Regions 1–3 (40 creatures) plus Region 4 (18 creatures, incl. Durgan at the Cinderforge Gate and Ro'ak's capstone), all four lieutenant fights + one Creator-native dragon (Aetherion) + one Noctheris-made dragon (Vorthak). Region 5 now includes the approved opening confrontation. |
| `08_items_artifacts.md` | **STUB — template only.** | To consolidate scattered drops: Sunstrike Longsword, Lord Commander's Sigil, Moonwhisper Long/Short Blades, Moonwhisper Circlet, Whisper-Trophy, Aetherion's throat-scale, Stone Blessings, Crown Road Wraith's letter for Runlan, soul-glass shards, black-flame ember, sealed letter to Aerinith, and others. |
| `09_plot.md` | **STUB — template only.** | Plot is implicit in lieutenant order and bestiary; main beats, midpoint, lowest-point, branches, endings, foreshadowing need writing. |
| `10_glossary.md` | **STUB — template only.** | Proper-noun table, vocabulary, naming conventions, forbidden names. |

---

## Region structure & status

| Region | Zone | Bestiary creatures | Status |
|---|---|---|---|
| 1 | The Greenfields | 13 (incl. Ser Kael capstone) | Done |
| 2 | The Old Forest | 14 (incl. Aetherion #13 + Seraphiel #14) | Done |
| 3 | The Demesne Moors | 13 (incl. Vorthak #13 multi-encounter) | Done |
| 4 | The Black Spires & Mother's Fjord | 18 creatures, incl. Durgan at the Cinderforge Gate (mid-region) and Ro'ak in Mother's Hearth (capstone). | Done |
| 5 | The Pit of Noctheris | The party climbs down the shaft opened when Ro'ak falls. One boss room. Noctheris herself as capstone — single phase, ability escalation across 5 HP tiers. | In progress |

### Endgame structure (locked)

- **Region 4 capstone = Ro'ak**, in **Mother's Hearth** at the summit of the Black Spires.
- **When Ro'ak dies**, the Cinder-Hearth in the hall dies, the floor cracks open, and Noctheris pulls his body down through the shaft.
- **Region 5 begins** with the party climbing carefully down that shaft, hand over hand, into **the Pit of Noctheris** — her self-imposed prison. A circular chamber of black stone with faintly violet-glowing runes scribed floor to ceiling on the curved walls. Noctheris chained by both wrists to the floor at the center. Chains and runes of her own making.
- **Before the first blow:** Ro'ak's body lies beside Noctheris. She knows he is dead and cannot be brought back. She quietly tells the arriving party, "You took my son from me." She then deliberately breaks her self-imposed bindings, and combat begins. This opening is locked; the remaining encounter details are pending.
- **Region 5 capstone = Noctheris**, in the Pit. **One phase.** Ability escalation across 5 HP tiers (100 / 80 / 60 / 40 / 20). All heroes present. She dies for good. No mercy path.
- **On victory:** no cutscene. The party leaves the mountains. The region gradually restores itself. Ro'ak's army withers and dies now that he and Noctheris are both gone.

---

## Named NPCs already established

- **Captain Aerinith** — elven ranger-captain at Greenwatch. Knew Seraphiel from her Council days; receives her circlet and letter from the party after the Cradle.
- **Ser Eadric of the Cathedral Guard** — turn-in NPC at the half-collapsed chapel two days east of Crownhaven. Receives the Lord Commander's Sigil from Kael and the Cathedral questline tokens.
- **The Briarwidow** — named NPC in Region 3 (Demesne Moors, creature #11). Optional encounter.
- **Crown Road Wraith** — Region 3 named entity; drops a sealed letter addressed to Runlan, by name. Narrative hook.

---

## Sequel hooks already planted

- **The Red Chalice** in the west — they will notice corruption-taint on the party's gear (Seraphiel's Short Blade especially).
- **The sealed door beneath Dreadvik** — Noctheris's actual prison-crack. Final-battle and post-game thread.
- **The dwarves who vanished to the far north** after the Hollowing — alive somewhere.
- **The Eastern Ocean uncrossed** beyond Dreadvik — old things live there.
- **Seraphiel's tainted Short Blade** — carries a corruption-taint that future factions will notice.

---

## What to do next when you (the new assistant) pick up this project

1. Read the eleven numbered lore files in order.
2. Re-read this file for status and conventions.
3. Confirm with the user where they want to resume. Region 4 (The Black Spires & Mother's Fjord) is done; the likely next step is Region 5 (Mother's Hearth, Prison of Noctheris) — the descent and the Noctheris capstone.
4. Follow the Q&A format: numbered prompts → user picks letters → assistant drafts full inline text → user says "lock in" → assistant commits.
5. If the user asks for something that contradicts a locked lore convention above, stop and flag it before drafting.
