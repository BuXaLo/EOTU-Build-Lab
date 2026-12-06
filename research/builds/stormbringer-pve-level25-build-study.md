# Stormbringer PvE — build study (Lv.25)

Сверка: 2026-12-06. Источники и достоверность указаны явно. Это исследовательская версия для актуального декабрьского плейтеста, а не утверждение о live-мета.

## Источники
- [Оригинальный планировщик Stormbringer](https://gamingwithdaopa.ellatha.com/eotu/wiki/talents/stormbringer/) — 143 таланта, PvE Sigil/PvP Crimson Sigil, уровневые требования и бюджет; основной справочник описаний.
- [Официальное объявление плейтеста](https://store.steampowered.com/news/app/3767660/view/714545101887507293) — 4–11 декабря 2026 UTC, Stormbringer входит в четыре доступных класса.
- [Предварительный обзор The Games Wiki](https://thegameswiki.com/embers-of-the-uncrowned/wiki/stormbringer) — описывает старую/предварительную мету (Lightning Volley overload-dump, Blade Storm crit-chain, Wind Resonance sniper); полезен как гипотеза, не как доказательство для текущей версии.
- Репозиторные источники: `data/talents/stormbringer.json`, сохранённые HTML/JS планировщика, `research/source-analysis/stormbringer-validator-rules.md`.

## Состояние охвата
Текущая страница планировщика перечисляет 143 таланта (PvE и PvP вместе). Для PvE исследования учитываются PvE Sigil-узлы; PvP Crimson Sigil-узлы не переносим в PvE билды. Описания доступны в оригинальном планировщике, но отдельные численные боевые параметры (коэффициенты навыков, MP/SP, анимации, длительности статусов и фактические DPS) на странице талантов не раскрыты.

## Модель механик и статус доказательств

### Ресурсы и окна
- Aeroenergy: достижение полного заряда даёт через Brimming Airflow +10% ATK на 3s; Aeroenergy Overdrive также активируется при полном заряде на 3s, но эффект самого Overdrive в доступном описании не раскрыт.
- Pressure Blast II: даёт +15 Aeroenergy, Resonance (1/2), Barrier 10% max HP, +15% power и Movement tag; Blast Momentum повышает ATK на 7.5/15% на 5s. Высокое давление может оглушать финальным взрывом на 1/1.5s.
- Mana Discharge: окно базовых атак. Rebound Current генерирует 3/5 Aeroenergy за hit; Mana Crush даёт скорость базовых атак +10/20% и bonus damage +20/40; убийство базовой атакой продлевает buff на 2/4s (ICD 5s). Это ресурсный/аддовый инструмент, не гарантированный boss-DPS прирост.
- MP: Airflow Attunement на Lv25 снижает MP cost Wind/Lightning на 3/5/7/8/9%. Lightning Frenzy даёт +15% Critical Accuracy Lightning skills ценой +20% MP cost; брать только если MP sustain позволяет.
- Static / Overload: Static Infusion усиливает следующие 3/6 базовых атак на 30% на 10s и прекращается при входе в Overload. Blade Lightning при полном Static входит в Overload. Точный порог/длительность/сброс зарядов не подтверждены.
- Resonance: Pressure Blast II даёт 1/2 стака; Sonic Javelin II детонирует Resonance. Точный cap, длительность и расход стаков неизвестны. Resonance Link сбрасывает cooldown Sonic Javelin/Sonic Javelin II при детонации (ICD 8s).
- Electrocution: ключевой setup-дебафф для Thunderstroke, Blade Lightning и Lightning Javelin. Его длительность и шанс наложения вне конкретных талантов неизвестны.
- Erosion: упоминается как статус от Tornado Blast; точный эффект/длительность не установлены доступными описаниями.
- Barrier/Knockdown/Stun: Pressure Blast II barrier 10% max HP; Blade Storm II max-charge финал Knockdown; Pressure Blast II финал может Stun. Эти контрольные эффекты зависят от попадания/заряда.

### Ключевые активные навыки и модификации
- Tornado Blast: Gale Offensive 50/70% bonus damage и притяжение в 1.5m, CD 10/8s. По цели с Orb: Gust Vacuum усиливает Vacuum power 5/10% на 3s; Gale Surge сокращает Typhoon CD 0.75/1.5s; Erosion шанс 50/100% (ICD 1.5s).
- Thunderstroke: по Electrocution цели Electrocution Spread наносит 60/120% AoE; Static Buildup даёт 50/100% шанс +1 Static. При 3 Resonance Thunderstroke может вызвать Lightning Bolt 100/200% (ICD 5s; шанс/расход проверять по странице таланта).
- Pressure Blast II: описан выше; связывает Wind, Aeroenergy, Resonance и защиту.
- Blade Storm II → Blade Lightning: +10% power; Blade Storm II отталкивает, max-charge финал Knockdown. Blade Lightning при полном Static входит в Overload; Intensified Electrocution даёт +80/150% bonus damage по Electrocution.
- Galvanic Field II: усиливает получаемый целью урон на 2% на 2s до 5 стаков (суммирование/источник не измерены).
- Twister II: +33% power, периодические ветры, расходует MP вместо SP, CD 20s.
- Spell Awakening: полная Aeroenergy; Mental Fortitude восстанавливает 15/30 MP за Wind/Lightning skill в buff-окне; Storm Guard Barrier 25/50% max MP; Offensive Awakening ATK +5/10 до 5 стаков; Awakening Cycle сокращает CD на 0.5/1s за Wind/Lightning skill.
- Thundercloud: Brewing Tempest ATK +10/20% на 5s; Reflux +2/5 Aeroenergy on hit; Fracture DEF −5/10 на 3s до 5 стаков; Thunderbolt Momentum kill сокращает Thunderbolt CD 0.5/1s.
- Lightning Javelin (улучшение Sonic Javelin): +30% power, +2s CD, цепляется к ближайшим врагам и заряжает Static. По Electrocution цели Lethal Electrocution даёт +8/16% Critical Damage на 5s.
- Lightning Volley: шанс 15/30% наложить Electrocution; в Overload по Electrocution цели Knockdown шанс 50/100%, ICD 3s. Overload Amplification усиливает Thunderbolt skills на 10/20% на 4s.
- Sonic Javelin II: два срабатывания; +15% при 3 Resonance. Typhoon’s Aftermath даёт +50/100% bonus damage, если применён в течение 3s после Typhoon (ICD 8s). Resonant Momentum при детонации +10/15% ATK на 4s. Resonance Reflux +5/10 MP recovery на 4s. Pressure Cycle на полном Aeroenergy сокращает Vacuum CD 1.5/3s.
- Swift Flow (Lv20): CDR 2.5/4/5/6/7%.
- Storm Strike (Lv20): 5 рангов; описание численной величины на странице требует отдельной сверки.
- Airflow Attunement (Lv25): пять рангов, MP cost reduction до 9%.

### Система урона
Доступные источники подтверждают относительные бонусы (% power, bonus damage, ATK, Critical Accuracy/Critical Damage, DEF reduction, Damage Taken Increase), но не дают полной формулы, базовых коэффициентов, порядка применения модификаторов, крит-множителя, DEF-кривой, AoE falloff/target cap. Поэтому численное сравнение DPS/TTK было бы недостоверным. Приоритеты ниже — качественные, не симуляционные.

## Карта синергий
1. Electrocution → Lightning Javelin/Thunderstroke → Static → Lightning damage в течение 5s → Electric Wave (100/200% bonus damage). Для AoE это наиболее явная цепь распространения урона.
2. Electrocution → Thunderstroke: AoE 60/120%; одновременно шанс получить Static 50/100%.
3. Static → Blade Lightning/Overload → Lightning Volley: вложение Static в усиленное состояние и затем Overload-эффекты; Static Infusion заканчивается при входе в Overload, значит не считать оба окна одновременными.
4. Pressure Blast II → Resonance → Sonic Javelin II: детонация + возможный MP/ATK buff и CD reset. Стаки выше двух и точный порядок детонации не подтверждены.
5. Typhoon → Sonic Javelin II в 3s: бонус +50/100%; если совпадает с Resonance detonation, потенциально активирует Resonant Momentum/reset. Тайминг окна не измерен.
6. Orb → Tornado Blast → Vacuum/Typhoon: Vacuum +5/10% на 3s, Typhoon CD −0.75/1.5s; условная AoE/контрольная ветка, зависит от доступности Orb.
7. Spell Awakening → серия Wind/Lightning: MP refund и ATK stacks; сильное окно потенциально, но duration/cooldown и число помещающихся навыков неизвестны.
8. Typhoon/Electric skills → Wind Pressure Chain: сокращение CD Blade Storm II/Blade Lightning на 0.5/1s; гибридная ротация может циклически ускорять обе ветки.
9. Blade Storm II/Blade Lightning hits → Razor Wind Erosion: DEF −5/10 и MS −3/5% на 4s, до 3 стаков.
10. Lightning Volley в Overload → Thunderbolt skills: buff 10/20% на 4s; использовать только с навыками, чей Thunderbolt tag подтверждён.

## Сравнение направлений (качественное)
| Направление | ST | AoE | Ресурс/риск | Обоснование |
|---|---|---|---|---|
| Lightning/Overload | Наиболее перспективный burst-кандидат | Хороший через цепи, Electric Wave и Thunderstroke | Высокая MP-нагрузка; нужны Electrocution/Static | Много прямых связок крит-окна, Overload и Thunderbolt |
| Wind/Resonance | Кандидат на устойчивый ranged burst | Средний/хороший с Tornado Blast и Vacuum | Требует Aeroenergy/Resonance и точного 3s окна | Sonic Javelin II + Typhoon’s Aftermath и Pressure Blast II |
| Hybrid | Лучший кандидат на соло/группу по покрытию | Хороший | Риск распыления 24 очков и MP | Lightning setup + Wind control/resource; нуждается в проверке дерева |

Старый предварительный обзор The Games Wiki также упоминает Lightning Volley overload-dump, Blade Storm crit-chain и Wind Resonance sniper, но его нельзя считать текущим подтверждением: он опубликован до декабрьского плейтеста.

## Кандидатные PvE loadouts (не подтверждены как оптимум)
Активные навыки ниже — функциональные рекомендации по покрытию; названия должны быть сверены с фактическим списком доступных навыков персонажа в текущем плейтесте. Utility выбираются ситуационно, поскольку доступные данные не подтверждают полный PvE Utility roster.
- **ST candidate:** Lightning Javelin, Lightning Volley, Thunderstroke, Blade Lightning, Sonic Javelin II, Spell Awakening. Utility: два доступных defensive/mobility слота по encounter; конкретные названия не назначать без подтверждения.
- **AoE candidate:** Tornado Blast, Thunderstroke, Lightning Javelin, Lightning Volley, Twister II, Blade Storm II/Blade Lightning. Utility: grouping/mobility + defense, если доступны.
- **Hybrid candidate:** Lightning Javelin, Thunderstroke, Sonic Javelin II, Tornado Blast, Blade Lightning, Spell Awakening. Utility: один mobility/escape и один defensive/interrupt по encounter, доступность подтвердить в игре.

## Ротации-кандидаты
**ST:** если доступно, наложить Electrocution → Lightning Javelin → реализовать 5s Electric Wave окно Lightning skill → Thunderstroke по Electrocution → на полном Static Blade Lightning/Overload → Lightning Volley в Overload → применить подтверждённый Thunderbolt skill в 4s buff. Pressure Blast II/Resonance и Typhoon → Sonic Javelin II использовать только если реально помещаются в соответствующие окна; не задерживать burst ради непроверенного setup.

**AoE:** Orb на приоритетную цель (если доступен) → Tornado Blast/Gale Offensive для притяжения → Electrocution spread/Thunderstroke → Lightning Javelin для цепи и Static → Electric Wave в 5s → Blade Storm II/Blade Lightning по плотной группе. Twister II — когда группа остаётся в зоне и MP приемлем.

**Hybrid:** Electrocution → Lightning Javelin → Thunderstroke; использовать Tornado Blast для группы/контроля и Orb-условных баффов; при полном Static реализовать Blade Lightning; сохранять Sonic Javelin II для Resonance/Typhoon окна, если setup доступен без потери основного цикла.

## Валидность 24 очков и честный статус
В репозитории есть визуальное дерево (143 nodes/145 edges), но это не полная модель валидатора. Код планировщика показывает: стоимость ранга по умолчанию 1, если `lv[].c` не переопределяет; бюджет берётся из `income[tree][level-1]` плюс бонусы/extra; prerequisites проверяются через `req` и `mode`, а визуальные SVG edges не являются гарантированным эквивалентом prerequisites. Извлечённый JSON не содержит income/req/mode/ban/gate/lv[].c. REST endpoint недоступен инструменту. Поэтому **ни один 24-point вариант нельзя маркировать проверенным по бюджету/требованиям**; точные последовательности вложения очков не публикуются как факт. Это не остановило качественное исследование механик, но блокирует заявленную пользователем проверку legality.

## Проверка всех требований / оставшиеся ограничения
- 143 таланта: полный перечень доступен на оригинальном планировщике; PvE/PvP разделять. Нельзя считать все 143 PvE.
- Skill descriptions: описания ключевых PvE skill-talents выше; полный активный skill roster, MP/SP, cast time, cooldown и Utility roster отсутствуют в доступных извлечённых данных.
- Реальные ограничения дерева и бюджет: правила алгоритма разобраны, фактический payload бюджета и req недоступен.
- Player sources: найден предварительный обзор меты, но нет проверяемых актуальных декабрьских обсуждений игроков, содержащих измерения Stormbringer. Не подменять их старой демо-метой.
- Build verification: ST/AoE/Hybrid представлены как качественные кандидаты, но не как легальные/оптимизированные 24-point билды. Это ограничение данных, не положительный результат валидации.

## Оригинальный планировщик
https://gamingwithdaopa.ellatha.com/eotu/wiki/talents/stormbringer/

## Concrete 24-point candidate builds

Three explicit candidate allocations are now stored separately:
- [Hybrid](../../builds/stormbringer/hybrid.md)
- [Lightning](../../builds/stormbringer/lightning.md)
- [Wind/Resonance](../../builds/stormbringer/wind-resonance.md)

All total 24 ranks assuming 1 point/rank. This is the requested planning budget, not confirmed in-game budget. The files include IDs, rank, route hypotheses, panels, rotations, exclusions, strengths and validation status. The exact active/Utility roster remains unresolved in source data; Utility slots are deliberately not fabricated.

| Criterion | Hybrid | Lightning | Wind/Resonance |
|---|---|---|---|
| ST | High qualitative | Highest Lightning-focused potential | High conditional burst |
| AoE | High | High via spread/chain/Electric Wave | Medium-high with Tornado/Orb |
| Burst | High, setup-dependent | Very high in Overload window | High in Typhoon→Sonic Javelin II window |
| Sustained | Medium | Medium-low, cooldowns unmeasured | Medium, resource/cooldown dependent |
| MP | Medium/strained | Strained; Frenzy tradeoff | Potentially improved by Resonance Reflux, unmeasured |
| Rotation | Complex | Complex | Most timing-sensitive |
| Status dependence | High | Very high | High (Resonance/Aeroenergy) |
| Survival/Utility | Pressure Blast barrier if equipped; Utility names unresolved | No defensive talents prioritized | Pressure Blast II barrier; Utility names unresolved |

**Recommendation for testing: Hybrid**, because it preserves Electrocution/Overload while investing in Sonic Javelin II/Resonance and Aeroenergy. This is coverage-based, not measured DPS optimum. The 24-point allocations are not certified legal: rank costs and req/mode/ban/gate are unavailable, and SVG edges are not prerequisite proof. No PvP Crimson Sigil nodes are included.


## Аудит согласованности панелей и талантов — 2026-12-06
Сверка с актуальной публичной страницей планировщика (143 таланта) выявила, что прежние панели называли навыки, но не включали соответствующие talent nodes. В кандидатные распределения внесены корректировки, чтобы включить явные узлы New Skill для Thunderstroke (7), Spell Awakening (45), Tornado Blast (2), а также Pressure Blast (15) для ветки Pressure Blast II (19). Включение Enhance Skill (26 Blade Lightning, 41 Twister II, 68 Lightning Javelin, 81 Sonic Javelin II) отражено как вложение в улучшение, но не доказывает, что базовый навык требует или не требует этот талант. Это различие требует проверки в игре.

| Узел | Что говорит источник | Что не установлено |
|---|---|---|
| 7 Thunderstroke; 45 Spell Awakening; 2 Tornado Blast; 15 Pressure Blast | Явно New Skill — талант выдаёт навык | Точные req/gate, стоимость, доступность одновременного экипирования |
| 26 Blade Lightning; 41 Twister II; 68 Lightning Javelin; 81 Sonic Javelin II | Явно Enhance Skill — улучшает названный навык | Является ли базовый навык классовым/стартовым, заменяет ли улучшенный вариант слот, правила equip |
| 19 Pressure Blast II | Enhance Skill | Требует ли именно 15 и какие дополнительные prerequisites; визуальные рёбра не доказательство |

Публичная страница планировщика разделяет PvE Sigil и PvP Crimson Sigil. В доступной странице Utility-секция не дала подтверждённого полного перечня именно двух PvE Utility slots и правил их экипировки. Наличие PvP талантов Recovery/иных навыков не доказывает их Utility-доступность в PvE; поэтому Utility не заполнены выдуманными названиями и панели не считаются полностью готовыми.

### Обновлённый статус кандидатов
После коррекции три распределения остаются предварительными: таблицы в файлах содержат базовые распределения, а audit correction ниже фиксирует изменения, итог 24 ранга при условной стоимости 1/ранг и явно перечисляет неизвестные. Ни один билд не сертифицирован легальным: отсутствуют доступные в локальном JSON поля income, rank costs, req/mode/ban/gate. Указанные визуальные связи не использовались как доказательство prerequisites.

### Ротации: практическая верификация
Ротации проверены только на соответствие перечисленным панелям и описанным талантным триггерам. Не подтверждены игровым тестом реальные cooldown/cast time, доступные ресурсы, порядок наложения/снятия статусов и исполнимость 3–5-секундных окон. Для Lightning последовательность Electrocution → Javelin/Static → Lightning damage в 5s → Electric Wave → Thunderstroke → Overload/Volley должна тестироваться; Static Infusion прекращается при входе в Overload, поэтому эффекты нельзя считать одновременными. Для Wind: Pressure Blast II создаёт Resonance, но третий стак/наличие Resonance перед Sonic Javelin II и Typhoon→Sonic Javelin II 3s окно требуют теста. Численные DPS, MP-окупаемость и тайминги не заявляются.
