# Stormbringer — исследовательский журнал механик

Дата начала: 2026-12-06  
Версионный приоритет: плейтест, начавшийся 2026-12-04. Исторические материалы до этой даты не переносить в текущую базу без проверки.

## Источники и рамки

- Актуальная страница дерева: https://gamingwithdaopa.ellatha.com/eotu/wiki/talents/stormbringer/
- Сохранённая копия этой страницы и её ресурсы в репозитории.
- Официальное объявление плейтеста: https://store.steampowered.com/news/app/3767660/view/714545101887507293 (плейтест 4–11 декабря 2026; четыре класса, включая Stormbringer).
- Текст страницы планировщика, доступный через веб-поиск, подтверждает 143 таланта и раскрывает часть описаний. Это данные описаний/планировщика, не независимое измерение поведения в бою.

Статусы: **Подтверждено описанием** — прямо следует из текущего текста таланта; **Вывод** — логическая связка, требующая проверки в игре; **Гипотеза** — непроверенная механика/тайминг.

## Первичные механические связи, извлечённые из текущего дерева

### Lightning / Static / Overload

- **Подтверждено описанием:** Lightning Javelin заменяет Sonic Javelin, даёт +30% силы, цепляется к ближайшим врагам, имеет +2s cooldown и заряжает Static.
- **Подтверждено описанием:** Static Infusion усиливает следующие 3/6 базовых атак на 30% на 10s; эффект прекращается при входе в Overload.
- **Подтверждено описанием:** Electric Wave: Lightning-урон в течение 5s после получения Static вызывает круговую волну от поражённой цели с 100/200% bonus damage.
- **Подтверждено описанием:** Static Convergence даёт Lightning Javelin или Thunderstroke шанс 15/30% получить заряд Static.
- **Подтверждено описанием:** Static Cycle сокращает cooldown Lightning Volley на 0.5/1s при накоплении Static.
- **Подтверждено описанием:** Lightning Volley имеет шанс 15/30% наложить Electrocution; Overload-версия по уже Electrocution-цели имеет шанс 50/100% Knockdown (cooldown 3s).
- **Подтверждено описанием:** Overload Amplification при использовании Lightning Volley в Overload усиливает Thunderbolt skills на 10/20% на 4s.
- **Подтверждено описанием:** Overload Mastery повышает силу Overload skills на 15%.
- **Вывод:** Lightning Javelin может одновременно быть входом в Static, триггером Electric Wave и источником цепного AoE; приоритет зависит от того, успевает ли игрок реализовать 5s окно до/во время Overload.
- **Неизвестно:** точный порог Static для Overload, длительность/правила зарядов, список Overload skills и формула урона/порядок применения модификаторов.

### Electrocution → Thunderstroke / Lightning Javelin / Lightning

- **Подтверждено описанием:** Thunderstroke по Electrocution-цели наносит AoE 60/120%; Static Buildup даёт ему шанс 50/100% добавить Static charge при том же условии.
- **Подтверждено описанием:** Intensified Electrocution усиливает Blade Lightning по Electrocution-цели на 80/150% bonus damage.
- **Подтверждено описанием:** Lethal Electrocution: Lightning Javelin по Electrocution-цели даёт +8/16% Critical Damage Rate на 5s.
- **Подтверждено описанием:** Electrifying Momentum: Electric skills против Electrocution-цели дают +3/6% Critical Accuracy и +5/10% Critical Damage Rate на 5s; cooldown 15s.
- **Подтверждено описанием:** Withering Thunderstrike снижает ATK поражённых Lightning Javelin целей на 5% на 5s (в отображенном тексте второго ранга строка требует сверки).
- **Вывод:** Electrocution — важный setup-дебафф: его выгодно наложить до Thunderstroke/Blade Lightning/Javelin, но реальная ценность зависит от вероятности/длительности Electrocution и времени действия цели.

### Wind / Typhoon / Vacuum / Aeroenergy

- **Подтверждено описанием:** Полная зарядка Aeroenergy даёт +10% ATK на 3s через Brimming Airflow.
- **Подтверждено описанием:** Aeroenergy Overdrive даёт состояние на 3s при полной зарядке Aeroenergy.
- **Подтверждено описанием:** Typhoon Link: Typhoon skills сокращают cooldown Vacuum skills на 1s; Vacuum skills усиливают Typhoon skills на 15% на 3s.
- **Подтверждено описанием:** Gale Surge: Tornado Blast по врагу, где размещён Orb, сокращает cooldown Typhoon skills на 0.75/1.5s.
- **Подтверждено описанием:** Gust Vacuum: Tornado Blast по врагу с Orb усиливает Vacuum skills на 5/10% на 3s.
- **Подтверждено описанием:** Tornado Blast по врагу с Orb может дать Erosion (50/100%, cooldown 1.5s); Gale Offensive добавляет 50/70% урона и притягивает врагов в радиусе 1.5m, cooldown 10/8s.
- **Вывод:** связка Orb → Tornado Blast → Vacuum/Typhoon может формировать короткое окно усиления и взаимного сокращения cooldown; проверить, насколько реально поддерживать 3s окно и что считается Typhoon/Vacuum skill.
- **Неизвестно:** способы и скорость восстановления Aeroenergy, точная механика Orb, список навыков по тегам, длительность Overdrive и конкретный бонус Overdrive.

### Cooldown / поддержка ротации

- **Подтверждено описанием:** Wind Pressure Chain сокращает cooldown Blade Storm II на 0.5/1s от Typhoon skills и Blade Lightning на 0.5/1s от Electric skills.
- **Подтверждено описанием:** Resonance Link: детонация Resonance сбрасывает cooldown Sonic Javelin и Sonic Javelin II; внутренний cooldown 8s.
- **Подтверждено описанием:** Razor Wind Erosion при каждом попадании Blade Storm II или Blade Lightning снижает DEF на 5/10 и MS на 3/5% на 4s, до 3 стаков.
- **Вывод:** гибридный цикл может чередовать Typhoon и Electric, чтобы сокращать cooldown двух заряжаемых атак, но требуется проверить стоимость по времени анимаций/MP и частоту срабатывания.

## Карта синергий — рабочие кандидаты

| Цепочка | Условие/порядок | Ожидаемая выгода | Конфликт/неизвестное | Статус |
|---|---|---|---|---|
| Electrocution → Thunderstroke → Static | Наложить Electrocution, затем Thunderstroke | AoE 60/120% и шанс Static 50/100% | Длительность дебаффа, AoE коэффициент, ресурс | Описания подтверждены; цикл — вывод |
| Static → Lightning Javelin → Electric Wave | Получить Static, затем Lightning damage в 5s | Круговая волна 100/200% bonus damage; Javelin цепляется | Точная последовательность зарядов/Overload | Описания подтверждены; тайминг — вывод |
| Electrocution → Lightning Javelin | Javelin по дебаффнутой цели | +8/16% Critical Damage Rate на 5s | Сопоставление окон с cooldown | Описание подтверждено |
| Overload → Lightning Volley → Thunderbolt | Использовать Volley в Overload | +10/20% Thunderbolt power на 4s | Неизвестны список Thunderbolt skills и стоимость окна | Описание подтверждено; ротация — вывод |
| Orb → Tornado Blast → Vacuum/Typhoon | Враг под Orb; попадание Blast | Усиление Vacuum 3s, сокращение Typhoon cooldown, Erosion/притяжение | Доступность Orb и теги навыков | Описания подтверждены; практическая ценность — вывод |
| Typhoon ↔ Vacuum | Чередовать Typhoon и Vacuum | 1s CDR Vacuum и +15% Typhoon на 3s | MP/анимации и поддержание окна | Описание подтверждено; цикл — вывод |
| Typhoon/Electric → Blade Storm II/Blade Lightning | Чередовать типы навыков | CDR 0.5/1s на соответствующую заряжаемую атаку | Неизвестные базовые cooldown/касттаймы | Описание подтверждено; эффективность — вывод |

## Следующие проверки

1. Сверить полный перечень талантов и описания с локальным HTML, включая все ранги и пассивки.
2. Найти в HTML/JS описания самих навыков, теги, MP, cooldown, длительности и эффекты.
3. Уточнить Static stack threshold, Overload, Resonance и Aeroenergy из актуальных материалов/игровых наблюдений.
4. После этого собрать отдельно ST, AoE и гибридные панели/ротации; отмечать недостающие данные, не заменяя их догадками.


## Исследовательский проход 2 — цепочки и практические следствия (2026-12-06)

### Lightning: рабочая цепочка для проверки в бою

1. Наложить Electrocution (источник/длительность пока не установлены из доступного фрагмента описаний).
2. Применить Lightning Javelin по этой цели: талант Lethal Electrocution даёт +8/16% Critical Damage Rate на 5s; сам Javelin цепляется к ближайшим врагам и заряжает Static.
3. Если Static получен, в течение следующих 5s наносить Lightning damage для Electric Wave (100/200% bonus damage, круговая волна от поражённой цели).
4. Thunderstroke по Electrocution-цели: AoE 60/120%; Static Buildup может добавить заряд Static с шансом 50/100%.
5. При переходе в Overload проверить, не прекращается ли Static Infusion до расходования трёх/шести усиленных базовых атак. Не предполагать, что Static Infusion и Overload окно выгодно совмещаются: описание прямо указывает прекращение инфузии при входе в Overload.
6. В Overload использовать Lightning Volley, если доступен: может дать Knockdown по Electrocution-цели (50/100%, ICD 3s), а Overload Amplification усиливает Thunderbolt skills на 10/20% на 4s.

**Ограничение:** это порядок для тестирования, не подтверждённая оптимальная ротация. Нужны длительность Electrocution, точная шкала Static/порог Overload, длительности/кулдауны активных навыков и перечень Thunderbolt skills.

### Важные ресурсные/тайминговые конфликты

- **Static Infusion против Overload:** инфузия заканчивается при входе в Overload. Следует сравнить расход 3/6 базовых атак до порога с немедленным переходом в Overload; не складывать оба бонуса в расчёте без проверки.
- **Electrocution setup против окна урона:** бонусы Electrifying Momentum и Lethal Electrocution ограничены 5s, поэтому длинная подготовка может съесть полезное окно.
- **Overload Amplification:** усиление Thunderbolt skills длится 4s; навыки с длинной анимацией/кулдауном могут не успеть реализовать бонус. Точный список Thunderbolt skills пока не подтверждён.
- **Wind/Typhoon/Vacuum:** Typhoon Link даёт только 3s усиления Typhoon после Vacuum, а Gale Surge/Gust Vacuum завязаны на попадание Tornado Blast по цели с Orb. Это условная короткая связка, не постоянный пассивный бонус.
- **CDR и стоимость действий:** Wind Pressure Chain сокращает cooldown от применения других навыков, но не гарантирует выигрыш DPS: если генерация CDR требует лишней анимации/MP, нужен тест фактического цикла.

### Текущие выводы по выбору панели (предварительно)

- **Кандидаты для ST:** Lightning Javelin (цепочка Static + крит-окно), Thunderstroke (если поддерживается Electrocution), один надёжный Electrocution-аппликатор, и навыки, которые гарантированно используют 4–5s окна. Подтверждённого полного набора шести слотов пока нет.
- **Кандидаты для AoE:** Thunderstroke по Electrocution-целям; Lightning Javelin (цепное поражение); Tornado Blast с Orb (притяжение через Gale Offensive и условные Erosion/CDR); Vacuum/Typhoon навыки при подтверждении их доступности и ресурсоэффективности.
- **Гибрид:** наиболее перспективная на уровне описаний — Electrocution → Lightning Javelin/Thunderstroke → Static/Electric Wave, с Tornado Blast + Orb как отдельным AoE/control модулем. Это пока синергетическая гипотеза, не собранный/проверенный билд на 24 очка.

### Инвентаризация полноты источника

Сохранённый HTML содержит дерево, визуальные ранги и названия талантов, но в доступной статической копии не обнаружен полный справочник активных навыков с MP/SP, базовыми cooldown, длительностями и подробными tooltip самих навыков. Иконки и имена талантов не считаются доказательством этих параметров. Следующий исследовательский шаг — извлечь все описания tooltip, присутствующие в HTML (включая скрытые DOM-атрибуты), затем сверить с доступными материалами плейтеста от 2026-12-04 и вести отдельный список наблюдений из игры.


## Исследовательский проход 3 — проверка содержимого HTML (2026-12-06)

### Найденное точное описание Aeroenergy

В сохранённом HTML обнаружен один полный блок tooltip (Brimming Airflow, Lv. 1): «Fully charging Aeroenergy increases ATK by 10% for 3s». Tooltip поясняет: Aeroenergy достигает максимума при 100; при полной зарядке некоторые навыки можно немедленно использовать повторно; выше максимума Aeroenergy не накапливается.

Практическое следствие: не тратить генерацию Aeroenergy после 100; по возможности планировать повторное применение навыка, который явно поддерживает повторное использование, пока ресурс полон. ATK-бонус от Brimming Airflow короткий (3s), значит его следует синхронизировать с атакующим окном, а не считать постоянным.

### Проверка сохранённой копии

HTML содержит статическое дерево и один видимый tooltip-контент, а не полный набор tooltip всех 143 талантов. Поэтому он не раскрывает полный каталог активных навыков, MP/SP, cooldown и длительности. Это уточняет предыдущую запись: описания талантов в исследовательском журнале доступны из извлечённого набора, но детальные tooltip самих навыков в сохранённой странице представлены неполно.

### Текущая конфигурация сохранённого URL — не рекомендация

В HTML сохранён URL с lv=25, но сумма отображённых рангов равна 32 и включает PvE/PvP/utility-разделы; это нельзя трактовать как легальный 24-очковый PvE билд. Использовать эту конфигурацию только как образец состояния страницы, не как целевой билд.

### Действующий практический вывод

Пока нет полного набора skill tooltips и правил бюджета, фиксировать окончательные шесть активных слотов/24 очка было бы выдумкой. Наиболее предметные кандидаты из текущих подтверждённых талантов остаются Lightning Javelin + Thunderstroke + Lightning Volley вокруг Electrocution/Static, с отдельной проверкой AoE-модуля Tornado Blast/Orb. Для следующего шага нужны фактические описания активных навыков из игры или актуального источника плейтеста; недостающие числа оставлены открытыми.


## Проход 4 — актуальная публичная страница дерева (2026-12-06)

Источник: текущая страница планировщика, проверена сегодня; применяются только данные актуального плейтеста.

### Подтверждённые механики, дополнение
- **Resonance:** Pressure Blast/II накладывает 1/2 стака; Thunderstroke по 3 стакам может вызвать Lightning Bolt с шансом 50/100%, уроном 100/200%, ICD 5s. Sonic Javelin II при детонации даёт MP Recovery +5/10 и ATK +10/15% на 4s; Resonance Link сбрасывает cooldown Sonic Javelin и II (ICD 8s). После Typhoon skill Sonic Javelin II в течение 3s получает +50/100% bonus damage (ICD 8s).
- **Aeroenergy:** Pressure Blast/II даёт 8/15; Rebound Current во время Mana Discharge даёт 3/5 за базовую атаку. При полном ресурсе Pressure Cycle сокращает Vacuum cooldown от Sonic Javelin II на 1.5/3s. Полная зарядка включает Aeroenergy Overdrive на 3s; Brimming Airflow даёт +10% ATK на 3s.
- **Wind/Typhoon/Vacuum:** Pressure Blast II перемещает к цели, взрывается, даёт барьер 10% max HP и последующий взрыв; +15% силы и Movement tag. Twister II: +33% силы, периодический wind damage вокруг игрока, MP вместо SP, cooldown 20s. Typhoon Omen усиливает Typhoon на 7.5/15% на 3s после Twister II. Typhoon Link: Typhoon сокращает Vacuum cooldown на 1s; Vacuum даёт Typhoon +15% на 3s. Tornado Blast по цели с Orb даёт Vacuum +5/10% на 3s и сокращает Typhoon cooldown на 0.75/1.5s.
- **Lightning/Electrocution/Overload:** Lightning Javelin по Electrocution даёт +8/16% Critical Damage Rate на 5s. Electric skills против Electrocution дают +3/6% Critical Accuracy и +5/10% Critical Damage Rate на 5s (ICD 15s). Lightning damage в течение 5s после Static вызывает Electric Wave +100/200% bonus damage. Lightning Volley в Overload по Electrocution может вызвать Knockdown 50/100% (ICD 3s), а Volley в Overload усиливает Thunderbolt skills на 10/20% на 4s. Overload skills +15%. Lightning Frenzy: Lightning Critical Accuracy +15%, но MP cost +20%.
- **Дебаффы:** Blade Storm II/Blade Lightning при каждом попадании снижает DEF на 5/10 и MS на 3/5% на 4s, до 3 стаков. Galvanic Field II: попадания в области накладывают +2% incoming damage на 2s, до 5 стаков (описание rank 2).
- **MP tradeoff:** Airflow Attunement снижает MP cost Wind/Lightning на 3/5/7/8/9%; Lightning Frenzy повышает Lightning MP cost на 20%. Аддитивность неизвестна. Mana Discharge поддерживает basic-attack режим: Rebound Current генерирует Aeroenergy, Mana Crush повышает скорость/урон базовых атак; окупаемость времени атак требует теста.

### Многоступенчатые цепочки для проверки
1. Pressure Blast II → 2 Resonance stacks → добрать третий стак → Thunderstroke (Resonance Bolt) → Sonic Javelin II detonation → cooldown reset + ATK/MP buffs. Последний стак должен прийти из другого источника; неизвестно, расходует ли Resonance Bolt стаки.
2. Typhoon → Sonic Javelin II в 3s (+50/100%); если одновременно детонация Resonance — ATK/MP buffs и reset. ICD 8s ограничивает частоту.
3. Pressure Blast II (+15 Aeroenergy) → полный ресурс → Brimming Airflow/Overdrive → Sonic Javelin II → Vacuum CDR. Нужен тест исходного ресурса и порядка триггеров.
4. Electrocution → Lightning Javelin (crit window + Static) → Lightning damage/Electric Wave → Thunderstroke (AoE/Static) → Overload → Lightning Volley → Thunderbolt window. Окна 5s/4s требуют короткой последовательности.

### Ротационные приоритеты-кандидаты
- **ST:** Electrocution перед Lightning Javelin; Thunderstroke по Electrocution-цели и при 3 Resonance; Sonic Javelin II в 3s после Typhoon, если доступен и детонирует Resonance; Lightning Volley в Overload, затем реализовать Thunderbolt window. Lightning skills — в Static 5s окне, если Electric Wave взят.
- **AoE:** Tornado Blast с Gale Offensive для сбора; Thunderstroke по Electrocution-цели; Blade Lightning/Blade Storm II для DEF-стаков; Galvanic Field II — только если навык/талант входят в сборку.
- **MP:** Airflow Attunement — более безопасный гибридный кандидат; Lightning Frenzy брать только если +15% crit accuracy оправдывает +20% MP cost.

Это механически обоснованные приоритеты, не финальный билд: неизвестны точные затраты MP/SP, базовые cooldown/касттаймы, Electrocution duration, Static threshold, полный набор skill tags и бюджет рангов.
