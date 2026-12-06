# Stormbringer — сводка дерева и состояния исследования

Дата сверки: 2026-12-06. Приоритет источников: материалы плейтеста 2026-12-04—11 и текущая страница дерева. Это не готовый оптимизированный билд: без проверенной игровой стоимости очков и полного валидатора нельзя честно утверждать легальность 24-point распределения.

## Что удалось подтвердить

- Текущее дерево планировщика содержит 143 таланта Stormbringer; PvE ветка использует Sigil, PvP — Crimson Sigil. Страница планировщика прямо заявляет уровневые требования и бюджеты.
- Уровневые узлы, видимые в дереве: Mana Regeneration — Lv.10; Airflow Acceleration — Lv.15; Storm Strike и Swift Flow — Lv.20; Airflow Attunement — Lv.25. Это уровневые пороги, не доказательство того, что все ранги бесплатны или что общий бюджет равен 24.
- Важные активные умения/улучшения в PvE дереве: Tornado Blast, Thunderstroke, Pressure Blast II, Blade Storm II → Blade Lightning, Galvanic Field II, Twister II, Spell Awakening, Mana Discharge, Lightning Volley, Sonic Javelin II.
- Текущий плейтест официально объявлен на 4–11 декабря 2026; старые гайды не считаются актуальными без подтверждения.

## Исправления и уточнения к ранним заметкам

- Lightning Javelin, Thunderstroke, Lightning Volley и Sonic Javelin II — не взаимозаменяемые навыки. Lightning Javelin является улучшением Sonic Javelin; Sonic Javelin II — отдельное улучшение с Resonance detonation и двумя срабатываниями.
- Pressure Blast II: даёт Barrier на 10% max HP, создаёт следующее с задержкой взрывающееся облако/карман сжатого воздуха, +15% power и Movement tag.
- Spell Awakening: Mental Fortitude прямо подтверждает полную зарядку Aeroenergy и восстановление 15/30 MP за использование Wind/Lightning skills во время баффа. Storm Guard даёт Barrier 25/50% max MP; Offensive Awakening накапливает ATK +5/+10 до 5 стаков. Это делает Awakening ресурсно-атакующим окном, но длительность/кулдаун нужно подтвердить.
- Mana Discharge: Rebound Current даёт 3/5 Aeroenergy за попадание базовой атакой во время баффа; Mana Crush ускоряет базовые атаки и добавляет им урон. Ранее описанная связка ресурсной генерации требует учитывать, что это окно зависит от базовых атак.
- Lightning Frenzy даёт +15% Critical Accuracy Lightning skills, но повышает их MP cost на 20% — явный ресурсный tradeoff.
- Typhoon Link: Typhoon skill сокращает Vacuum cooldown на 1s; Vacuum skill усиливает Typhoon power на 15% на 3s. Это условная взаимная связка, не постоянный бонус.
- Resonance Link сбрасывает cooldown Sonic Javelin и Sonic Javelin II при детонации Resonance, ICD 8s.

## Карта практических синергий (механически обоснованные кандидаты)

1. **Electrocution → Lightning Javelin / Thunderstroke → Static → Lightning damage:** Lightning Javelin по Electrocution-цели активирует критическое окно; Static может быть получен от Javelin/Thunderstroke; Lightning damage в течение 5s после получения Static вызывает Electric Wave. Это кандидат на смешанный ST/AoE цикл, но длительности статусов и частота зарядов не измерены.
2. **Pressure Blast II → Resonance → Sonic Javelin II:** Pressure Blast II может наложить 1/2 Resonance; Sonic Javelin II детонирует Resonance, даёт MP Recovery и ATK баффы через таланты и может сбросить cooldown по Resonance Link. Требуется подтвердить доступный способ добрать 3 стака и поведение расхода.
3. **Typhoon → Sonic Javelin II в течение 3s:** Typhoon’s Aftermath даёт +50/100% bonus damage (ICD 8s); если детонация Resonance совпадает, доступны Resonant Momentum и возможный reset. Ценность зависит от анимаций/кулдаунов.
4. **Orb → Tornado Blast → Vacuum/Typhoon:** условные бонусы Tornado Blast по Orb-цели — Vacuum power +5/10% на 3s, Typhoon cooldown −0.75/1.5s, Erosion шанс 50/100%; Gale Offensive добавляет 50/70% bonus damage и притяжение. Хороший AoE кандидат, но стоимость пути/доступность Orb должна быть проверена.
5. **Spell Awakening → Wind/Lightning skills:** полная Aeroenergy + MP recovery за навыки и до 5 стаков ATK; потенциальное окно для дорогой гибридной ротации. Нужны длительность баффа, cooldown и измерение количества реально помещающихся действий.
6. **Lightning Volley в Overload:** накладывает Electrocution с шансом 15/30%; по Electrocution-цели в Overload может Knockdown (50/100%, ICD 3s), а Overload Amplification усиливает Thunderbolt skills на 10/20% на 4s. Нужны точные условия входа/выхода Overload и список Thunderbolt tags.

## Что пока нельзя честно заявить

- Не подтверждена формула «24 очка на Lv.25» и стоимость каждого ранга. BUILD_RULES.md задаёт бюджет как все доступные Sigil очки и просит точное распределение, но сам по себе не доказывает числовой бюджет.
- Топология из JSON позволяет увидеть связи, но не заменяет правила req/ban, пороги уровней и стоимость рангов. Кодек URL подтверждает round-trip, но не легальность.
- Нет измеренных базовых коэффициентов, MP/SP cost, cooldown/касттаймов для полного набора умений, длительности Electrocution/Static/Overload/Resonance и фактического DPS. Численный рейтинг ST/AoE был бы выдумкой.
- В имеющихся извлечённых данных нет подтверждённого полного перечня пассивных навыков и слотов; не назначать их по догадке.

## Следующий исследовательский рубеж

До публикации «готового» гибрида требуется извлечь из сохранённых JS/HTML или актуального планировщика: (а) точные Sigil budget/level thresholds, (б) prerequisite/ban rules, (в) активные skill descriptions с tags, MP/SP и cooldown, (г) пассивки/utility. После этого построить legality checker, перебрать допустимые 24-point распределения и сравнить ST/AoE/гибрид на явных метриках. Пока допустимо выпускать только механически обоснованные кандидатные направления, не валидированные билды.
