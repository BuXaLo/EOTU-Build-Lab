# Lightning Lv.25 — 24-point candidate

**Status:** preliminary; requested 24-point budget, assumed 1 point/rank. PvE Sigil only.

## Allocation
| ID | Talent | Rank | Cost |
|---:|---|---:|---:|
| 1 | Brimming Airflow | 1/1 | 1 |
| 7 | New Skill: Thunderstroke | 1/1 | 1 |
| 26 | Enhance Skill: Blade Lightning | 1/1 | 1 |
| 45 | New Skill: Spell Awakening | 1/1 | 1 |
| 12 | Mana Expansion | 1/5 | 1 |
| 29 | Mana Regeneration | 1/5 | 1 |
| 44 | Airflow Acceleration | 1/5 | 1 |
| 60 | Storm Strike | 1/5 | 1 |
| 63 | Lightning Volley | 1/1 | 1 |
| 64 | Volley Shock | 2/2 | 2 |
| 66 | Overload Amplification | 2/2 | 2 |
| 68 | Lightning Javelin | 1/1 | 1 |
| 69 | Static Infusion | 2/2 | 2 |
| 70 | Lethal Electrocution | 2/2 | 2 |
| 71 | Withering Thunderstrike | 1/2 | 1 |
| 72 | Enhanced Electric | 2/2 | 2 |
| 73 | Swift Flow | 2/5 | 2 |
| 86 | Airflow Attunement | 1/5 | 1 |
**Total: 24 assumed points.**

## Route
1→12→29→44→60→63→64→66; 60→68→69→70/71/72; 44→73; 60 and 73 visually converge on 86→90→94/95. Exact prerequisite semantics are not present in the static JSON; treat this as a route hypothesis, not a legality result.

## Panel
**Proposed active (6; simultaneous equip and base/upgrade slot behavior unverified):** Lightning Javelin, Lightning Volley, Thunderstroke, Blade Lightning, Sonic Javelin II, Spell Awakening.  
**Utility (2):** exact named Utility roster is not available in the source files; left unassigned rather than fabricated.  
**Passives:** talent ranks above.

## Rotation
Apply Electrocution (Lightning Volley if needed) → Lightning Javelin for Static → Thunderstroke on Electrocution → Lightning damage inside Electric Wave's 5s window → Blade Lightning at full Static/Overload → Lightning Volley during Overload → use confirmed Thunderbolt-tagged attack inside 4s amplification. Avoid Static Infusion assumptions after entering Overload; it ends there.

## Exclusions
Wind/Typhoon/Resonance ranks (81–93 except 86) excluded to concentrate points in Lightning modifiers. Deep Thunderstroke branch nodes 8–11 excluded pending confirmed prerequisites and rank-cost data. Lightning Frenzy is a high-MP tradeoff; remove it if MP starvation occurs.

## Validation
24 arithmetic points under 1/rank assumption. Actual budget, rank costs, requirements and legal unlock order unverified. Confidence: medium-high synergy, low legality/optimality.


## Audit correction — skill unlocks (2026-12-06; supersedes earlier panel/allocation)
Earlier panel omitted its unlock talents. Corrected 24-rank candidate: **add 7 Thunderstroke, 26 Blade Lightning, 45 Spell Awakening**; remove **one rank from 86 Airflow Attunement** (2→1), **94 Lightning Frenzy**, and **95 Overload Mastery**. Revised total 24 at provisional 1 point/rank. Panel maps to nodes 68 Lightning Javelin, 63 Lightning Volley, 7 Thunderstroke, 26 Blade Lightning enhancement, 81 Sonic Javelin II enhancement, 45 Spell Awakening; 68/81 are not treated as proof of base-skill unlock. Nodes 68/81 are “Enhance Skill”; base-skill availability and replacement/equip semantics remain unverified. The six-slot coexistence is not proven.


## Published allocation correction (2026-12-06)
The allocation table above is the operative revised candidate; prior audit-correction prose describes the intended delta, not a second allocation. Each listed rank is provisionally costed at 1. Active skill grants are only asserted for nodes explicitly marked New Skill; Enhance Skill nodes are upgrades and are not assumed to unlock base skills. Simultaneous equip and slot replacement are unverified. Total is 24 assumed points; this is not a validated in-game budget.
