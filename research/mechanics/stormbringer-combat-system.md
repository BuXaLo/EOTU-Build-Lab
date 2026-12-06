# Stormbringer — боевая система и модель урона
Дата: 2026-12-06. Приоритет: плейтест с 2026-12-04. Источник: актуальное дерево https://gamingwithdaopa.ellatha.com/eotu/wiki/talents/stormbringer/ и сохранённая копия. Описания талантов подтверждают заявленные эффекты, но не измеренную боевую формулу. Метки: **Описание**, **Вывод**, **Неизвестно**.

## 1. Система урона
| Понятие | Подтверждено | Неизвестно |
|---|---|---|
| ATK | Brimming Airflow: +10% ATK на 3s при полном Aeroenergy. | Преобразование ATK в урон и порядок бонусов. |
| Skill Power | Таланты повышают power отдельных групп (Thunderbolt, Typhoon, Overload). | Коэффициент/плоская прибавка/множитель. |
| Bonus Damage | Отдельная формулировка: Electric Wave +100/200%, Intensified Electrocution +80/150%. | Складывается ли с Skill Power и прочими бонусами. |
| Critical Accuracy | Electrifying Momentum +3/6% на 5s против Electrocution; Lightning Frenzy +15% для Lightning. | Конверсия, база, cap. |
| Critical Damage Rate | Таланты дают +5/10% или +8/16% на 5s. | Базовый крит-множитель и сложение. |
| DEF | Blade Storm II/Blade Lightning снижают DEF на 5/10 за hit, до 3 стаков на 4s. | Формула mitigation, минимум/cap, порядок. |
| DEF Reduction | Уменьшает показатель DEF. | Нельзя переводить в фиксированный % урона без формулы. |
| Damage Taken Increase | Galvanic Field II: +2% на 2s, до 5 стаков (описан rank 2). | Аддитивность/мультипликативность и общий cap. |
| AoE | Thunderstroke по Electrocution: +60/120% AoE damage; Electric Wave — круговая волна. | Falloff, лимит целей, коэффициенты по числу/позиции целей. |
| Статусные бонусы | Только конкретные таланты по Electrocution/Static/Resonance; универсального множителя нет. | Порядок и совместимость. |

Каркас Damage = F(ATK, Skill Power, skill coefficient, DEF, critical, bonus damage, damage-taken modifiers, statuses) — **не формула игры**. Коэффициенты и порядок операций не установлены.

## 2. Ресурсы и статусы
### Electrocution
Носитель — противник. Lightning Volley: шанс 15/30% наложить. Thunderstroke по цели: +60/120% AoE damage; Static Buildup может дать Static. Lightning Javelin по цели: +8/16% Critical Damage Rate на 5s. Electrifying Momentum: Electric skills +3/6% Critical Accuracy и +5/10% Critical Damage Rate на 5s (ICD 15s). Blade Lightning +80/150% bonus damage. Длительность, максимум, сброс и прочие аппликаторы неизвестны.

### Static
Ресурс Stormbringer (точная визуализация не подтверждена). Lightning Javelin заряжает; Static Convergence даёт Lightning Javelin/Thunderstroke шанс 15/30% на +1; Thunderstroke по Electrocution со Static Buildup — 50/100% шанс +1. Lightning damage в течение 5s после получения Static вызывает Electric Wave +100/200% bonus damage. Static Cycle сокращает Lightning Volley CD на 0.5/1s при накоплении. Static Infusion: следующие 3/6 базовых атак +30% на 10s; прекращается при входе в Overload. Заряды, порог Overload, decay и эффект на максимуме неизвестны; не путать заряды Static с усиленными атаками.

### Overload
Состояние персонажа (вывод). Порог/длительность/выход неизвестны. Overload Mastery: skills +15% power. Lightning Volley в Overload по Electrocution: Knockdown 50/100%, ICD 3s; использование Volley в Overload усиливает Thunderbolt skills +10/20% на 4s. Вход прекращает Static Infusion.

### Aeroenergy / Overdrive
Aeroenergy на персонаже, cap 100; выше не копится. Pressure Blast/II +8/15; Rebound Current во время Mana Discharge +3/5 за попадание базовой атакой. При полном ресурсе некоторые навыки можно повторить; Brimming Airflow +10% ATK на 3s; Aeroenergy Overdrive на 3s. Pressure Cycle: Sonic Javelin II при полном ресурсе сокращает Vacuum CD на 1.5/3s. Полный список генераторов/расходов, повторных навыков и эффект Overdrive неизвестны.

### Resonance
Стаки на цели (вывод). Pressure Blast/II: +1/+2 стака. Thunderstroke по 3 стакам: Lightning Bolt, шанс 50/100%, урон 100/200%, ICD 5s. Sonic Javelin II детонирует Resonance: Resonance Reflux даёт MP Recovery +5/10 на 4s; Resonant Momentum ATK +10/15% на 4s; Resonance Link сбрасывает CD Sonic Javelin и II, ICD 8s. Три стака — условие таланта, не доказанный общий cap. Длительность/расход неизвестны; не установлено, расходует ли Resonance Bolt стаки.

### Erosion и прочие
Erosion на противнике: Tornado Blast — шанс 50/100%, ICD 1.5s; Wind Rift накладывает от Twister/Twister II. Полный эффект/стаки/длительность неизвестны. Не смешивать с Razor Wind Erosion: Blade Storm II/Blade Lightning hit снижает DEF 5/10 и MS 3/5% на 4s, до 3 стаков.
Orb: Tornado Blast по Orb-цели даёт Vacuum power +5/10% на 3s, Typhoon CD −0.75/1.5s и может вызвать Erosion; установка/радиус/длительность Orb неизвестны.
Pressure Blast II: barrier 10% max HP; длительность/поглощение неизвестны.
Mana Discharge: Rebound Current генерирует Aeroenergy; Mana Crush basic attack speed +10/20%, bonus damage +20/40; убийство базовой атакой продлевает buff +2/4s, ICD 5s. Базовая длительность/стоимость неизвестны.
Twister Guard: Twister/Twister II damage taken −3/4% на 3/4s, до 3 стаков; refresh неизвестен.
Galvanic Field II: +2% damage taken на 2s, до 5 стаков (rank 2); stacking с другими debuff неизвестен.
Typhoon/Vacuum Link: Typhoon сокращает Vacuum CD на 1s; Vacuum даёт Typhoon +15% power на 3s; полный список тегов неизвестен.

## 3. Таблица генерации ресурсов
Таблица неполная; числа — описания талантов, не измерения.
| Ресурс | Источник | Количество | Условие |
|---|---|---:|---|
| Electrocution | Lightning Volley | 15/30% шанс | Попадание |
| Static | Lightning Javelin | Заряжает, число неизвестно | Trigger уточнить |
| Static | Static Convergence | 15/30% шанс +1 | Javelin или Thunderstroke |
| Static | Thunderstroke/Static Buildup | 50/100% шанс +1 | Цель Electrocution |
| Aeroenergy | Pressure Blast/II | +8/15 | Use/hit уточнить |
| Aeroenergy | Mana Discharge/Rebound Current | +3/5 | Базовая атака попала при buff |
| Resonance | Pressure Blast/II | +1/+2 | Попадание |
| MP Recovery | Sonic Javelin II/Resonance Reflux | +5/10 на 4s | Детонация |
| ATK | Sonic Javelin II/Resonant Momentum | +10/15% на 4s | Детонация |
| CD reset | Resonance Link | Javelin и II; ICD 8s | Детонация |
| Vacuum CD | Sonic Javelin II/Pressure Cycle | −1.5/3s | Aeroenergy full |
| Typhoon CD | Tornado Blast/Gale Surge | −0.75/1.5s | Orb-цель |
| Vacuum CD | Typhoon Link | −1s | Typhoon skill |
| Typhoon power | Typhoon Link | +15% на 3s | Vacuum skill |
| Thunderbolt power | Overload Amplification | +10/20% на 4s | Volley в Overload |
| Static Infusion | Static Infusion | 3/6 атак +30% на 10s | Активация; заканчивается при Overload |

## 4. Эффекты и взаимодействия
| Триггер | Эффект | Ограничение |
|---|---|---|
| Thunderstroke по Electrocution | +60/120% AoE | Длительность статуса неизвестна |
| Thunderstroke по 3 Resonance | Lightning Bolt: шанс 50/100%, 100/200% урона | ICD 5s; расход стаков неизвестен |
| Javelin по Electrocution | +8/16% Critical Damage Rate на 5s | Короткое окно |
| Electric skill по Electrocution | +3/6% Critical Accuracy, +5/10% Critical Damage Rate на 5s | ICD 15s |
| Lightning после Static | Electric Wave +100/200% bonus damage | Окно 5s |
| Volley в Overload по Electrocution | Knockdown 50/100% | ICD 3s |
| Volley в Overload | Thunderbolt +10/20% на 4s | Теги не подтверждены |
| Overload skill | +15% power | Нужен Mastery |
| Pressure Blast II | +15 Aeroenergy, +2 Resonance, barrier 10% max HP | Use/hit triggers уточнить |
| Sonic Javelin II после Typhoon | +50/100% bonus damage на 3s | ICD 8s |
| Resonance detonation | MP/ATK buffs, возможный CD reset | ICD reset 8s |
| Tornado Blast по Orb | Vacuum +5/10% на 3s; Typhoon CD −0.75/1.5s | Orb неизвестен |
| Vacuum → Typhoon | +15% Typhoon power на 3s | Короткое окно |
| Typhoon → Vacuum | Vacuum CD −1s | Ценность зависит от таймингов |
| Blade Storm II/Blade Lightning hit | DEF −5/10, MS −3/5% на 4s, до 3 | Формула DEF неизвестна |
| Galvanic Field II | +2% damage taken на 2s, до 5 | Сложение неизвестно |

## 5. Схемы синергий
- Electrocution → Lightning Javelin (Static + крит-окно) → Lightning damage в 5s → Electric Wave → Thunderstroke по Electrocution. Далее тестировать Overload → Lightning Volley → Thunderbolt. Static Infusion прекращается при Overload.
- Pressure Blast II → 2 Resonance → получить третий стак из подтверждённого источника → Thunderstroke/Resonance Bolt → Sonic Javelin II detonation → MP/ATK buffs + reset. Третий источник и расход стаков не установлены.
- Pressure Blast II (+15 Aeroenergy) → добрать до 100 → Brimming Airflow (+10% ATK, 3s) и Overdrive (3s) → Sonic Javelin II при полном ресурсе. Overdrive effect и повторные навыки неизвестны.
- Orb на группе → Tornado Blast/Gale Offensive → условные Vacuum buff, Typhoon CDR, Erosion → Typhoon/Vacuum. Это гипотеза темпа.
- Typhoon → Sonic Javelin II в 3s (+50/100%) → при Resonance detonation и buffs/reset; учитывать ICD 8s.

## 6. Предварительные ротации — тестовые, не оптимизированные
### Single Target
1. Наложить Electrocution доступным источником (шанс/длительность неизвестны).
2. Lightning Javelin по цели: Static и критическое окно.
3. В течение 5s нанести Lightning damage для Electric Wave.
4. Thunderstroke по Electrocution; проверить Resonance Bolt при 3 стаках.
5. Если доступен Typhoon, Sonic Javelin II в 3s окне; детонировать Resonance при подтверждённой выгоде.
6. В Overload — Lightning Volley по Electrocution, затем реализовать Thunderbolt buff навыками с подтверждённым тегом.
7. Не расходовать короткое окно на долгий setup; контролировать MP.

### AoE
1. Установить Orb на группу, если доступен.
2. Tornado Blast/Gale Offensive для урона и стягивания.
3. Thunderstroke по Electrocution-целям.
4. Lightning Javelin для цепного поражения/Static; Electric Wave в 5s окне.
5. Blade Storm II/Blade Lightning для DEF stacks, если доступны.
6. Galvanic Field II — если цели остаются в поле достаточно долго.

### MP/тайминг
Aeroenergy cap 100: не рассчитывать на переполнение. Brimming Airflow — 3s, подводить урон к активации. Airflow Attunement снижает MP cost Wind/Lightning на 3/5/7/8/9%; Lightning Frenzy даёт +15% Lightning Critical Accuracy, но +20% MP cost; их совместная арифметика неизвестна. Mana Discharge/basic attacks генерируют Aeroenergy, но окупаемость не измерена. Resonance MP recovery не считать гарантированным решением без теста.

## 7. Неизвестные механики и план проверки
Неизвестны: формулы ATK/Power/Bonus Damage/crit/DEF; сложение и порядок модификаторов; skill coefficients, MP/SP, cooldown, cast time и hit count; длительность и аппликаторы Electrocution; Static cap/порог Overload/decay; Overload duration/exit и полный список Overload/Thunderbolt skills; Aeroenergy generators/spenders и Overdrive effect; Resonance duration/cap/consumption; Erosion effect; Orb application/radius/duration; AoE falloff/target cap; stacking Damage Taken Increase; реальная MP-экономика.

Протокол: записывать уровень/ATK/таланты, навык, цель, попадания, обычный/критический урон, статусы и ресурсы до/после, cooldown, buffs, число целей и дистанцию. Менять за тест одну переменную; случайные проки помечать.

## Текущая модель
Два связанных контура: Lightning (Electrocution → Static/Electric Wave → Overload/Thunderbolt) и Wind/resource (Aeroenergy → короткие ATK/Overdrive окна; Pressure Blast II связывает Aeroenergy и Resonance; Typhoon/Vacuum и Orb/Tornado Blast связывают cooldown и buffs). Гипотеза — совмещать окна 3–5s с сильными ударами. Без формул/таймингов это качественная модель, не численно оптимизированная ротация.
