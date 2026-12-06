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
