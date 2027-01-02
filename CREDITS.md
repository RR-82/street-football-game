# Благодарности и источники

## Движения людей

Движения игроков и зрителей (бег, ходьба, удары по мячу, стойка, радость, ожидание, сидение) —
записи захвата движения из базы CMU Graphics Lab Motion Capture Database, в конверсии BVH
Брюса Хане (cgspeed.com), репозиторий github.com/una-dinosauria/cmu-mocap. Данные свободны для
исследований и коммерческого использования; источник просят указать:

> The data used in this project was obtained from mocap.cs.cmu.edu.
> The database was created with funding from NSF EIA-0196217.

Эту строку нужно показать в титрах игры (экран «Об игре»).

Клипы готовит `scripts/mocap.ts` → `public/anim/cmu.json`:
`bun scripts/mocap.ts <папка с нужными .bvh>` (файлы лежат в `data/<человек>/` репозитория
cmu-mocap). Взяты записи: ходьба 07_01, трусца 35_17, бег 128_02, рывок 78_12, приставной шаг
78_29, бег спиной 143_39, удары и пас 10_02, 10_03, 11_01, игра головой 13_39, радость 79_69 и
118_05, подъём с земли 140_03, торможение 127_05, ожидание 40_10, сидение 13_04, стойки 77_02 и
140_06. Защитная и вратарская стойки, приём, отбор, финты, броски вратаря и досада поставлены
вручную поверх этих записей (`scripts/motion/author.ts`). Посмотреть аниматор лентой кадров:
`bun scripts/motion/live.ts <куда.png>`.

Живые куски (`scripts/motion/living.ts`, поле `moves`) для борьбы: сбитый шаг 104_13, кувырки 127_23 и 127_24, падение на
спину 90_18, подъём с земли 85_15; выпады — defend1 и defend2 из набора Рора (ниже).

Удары по мячу в воздухе (`scripts/motion/aerial.ts`): слёту 74_04, слёту в прыжке 75_16, прыжок для удара головой 13_11, приземление и подъём
после удара через себя 90_18 и 85_15; сам взмах через себя — расчёт (записи такого удара в свободных наборах нет).

Вратари (`scripts/motion/keeper.ts`): прыжки за верховым мячом 14_08 и 14_09, мяч с земли 111_18, броски рукой 15_12 и 69_71; стойка,
приставной шаг и прыжок вбок — keeper1, keeper2 и keeper3 из набора Рора (ниже).

Удары, пас, стойка защитника, выпад в отборе и две радости (на колени и руки к трибуне) — записи футболиста из набора
«Free mocap pack 05: Soccer» Андерсона Рора (Anderson Rohr, https://andersonrohr.gumroad.com/l/mocap_pack5), цена $0.
Автор разрешает использовать их в играх, в том числе коммерческих, но не раздавать набор отдельно: в репозитории лежат
только нужные куски внутри `public/anim/*.json`, сами файлы набора — нет. Перенос на наш скелет — `scripts/motion/fbx.ts`,
вырезка — `scripts/motion/soccer.ts`; чеканка (стопа, колено) — juggle1, juggle2 и juggle3 из того же набора, `scripts/motion/juggle.ts`, кивок головой
поставлен вручную поверх стойки из juggle2; целые куски ударов, паса и ведения для живых движений — `scripts/motion/living.ts`.

Радость и огорчение — `public/anim/joy.json`: 25 движений заданы вручную в `scripts/joy.ts` (углы суставов по ключевым
мгновениям) поверх поз из того же `cmu.json`. Чужих записей в них нет.
Скандал во дворе (закрывают лицо, стоят понурившись, извиняются, грозят пальцем, козыряют) — так же вручную, `scripts/motion/scandal.ts`,
последним: он дописывает пять клипов в готовый файл. Платок, кепка и причёска жильцов и осколки стекла собраны в коде.

## Модели людей

Игроки и зрители собраны из ресурсов **MakeHuman** (makehumancommunity.org), всё CC0:
базовая сетка и морфы — github.com/makehumancommunity/makehuman (a8bc2d5), веса скелета CMU и
пальцев — MPFB2 (github.com/makehumancommunity/mpfb2, 30c159e), кожа, глаза, брови и выкройки
футболки, шорт, куртки и джинсов — MH2_Asset_Repository_CCO (legacy-mh_system_CC0.zip).
Форма уложена симуляцией ткани в Blender, а обувь, гетры, шапки, волосы и карты складок сделаны
нашими скриптами; чужих логотипов и названий команд нет. Зимняя форма (`winter_*`): брюки — из той же выкройки
MakeHuman `male_casualsuit06` (CC0), рукав, ворот, перчатки, шапки, повязка и карты — свои скрипты. Цифры номеров — шрифт Rubik (OFL).
Сборка, версии и хеши архивов — `tools/humans/README.md`.

Строка для титров (по желанию, лицензия не требует):

> Character models built from MakeHuman assets (CC0) — base mesh, skins and garment patterns by
> the MakeHuman team and community; CMU skin weights from MPFB2.

## Жители улицы (прохожие, собака, велосипед, голуби)

Прохожие — упрощённые сетки тех же зрителей MakeHuman (выше), движения — из `cmu.json` и `joy.json`; пальто, сумка курьера,
велосипед и голуби собраны в коде (`src/world/life/folk/bodies.ts`), надписей и марок нет.

Собака — «Fox» из glTF Sample Assets (github.com/KhronosGroup/glTF-Sample-Assets, Models/Fox), переделана в лайку скриптом
`scripts/dog.ts` → `public/models/world/dog.bin`. Лицензии и строка, которую обязательно показывать (стоит в «Об игре»):

> Fox: mesh by PixelMannen (CC0 1.0); rigging and animation by tomkranis (CC BY 4.0); glTF conversion by
> @AsoboStudio and @scurest (CC BY 4.0). Modified: proportions, coat colour, tail and gait.
> https://creativecommons.org/licenses/by/4.0/

## Панорама зимнего дня

Poly Haven (polyhaven.com), лицензия CC0: snowy_park_01. Скачивает и готовит `scripts/fetch-assets.py`
(`python3 -I scripts/fetch-assets.py`) → `public/hdri/`.

## Мокрая коробка (пол, борта, ворота, листва)

Poly Haven (polyhaven.com), лицензия CC0, карты 2K с dl.polyhaven.org:

- asphalt_pit_lane — асфальт пола (`public/tex/court/asphalt_c.webp`, `asphalt_n.webp`);
- concrete_layers, concrete_layers_02, concrete, concrete_wall_007 — бетонные борта
  (`wall_c.webp`, `wall_n.webp`, форма сколов — `src/world/court/wallPanels.json`).

Карта луж и трещин, граффити, листья и эмаль ворот нарисованы своими скриптами, чужих
картинок и шрифтов в них нет. Собирают всё `tools/court/*.py` (`python3 -I`, нужны numpy и Pillow;
порядок аргументов — в начале каждого файла).

## Осенний двор (дома, деревья, машины, даль)

Дома, деревья, машины, фонари, скамейки, комнаты в окнах, листья и кладка сделаны для игры в Blender
скриптами `tools/world/` (сборка — `tools/world/README.md`), марок и чужих моделей нет. Из фотографий —
только четыре поверхности Poly Haven (polyhaven.com), CC0: asphalt_02, leaves_forest_ground,
bark_willow_02, grey_plaster → `public/tex/autumn/`.

Мяч (`src/world/ball.ts`) — своя текстура, рисуется кодом при запуске.

## Небо и свет осенней Москвы

Облака — панорамы Poly Haven (CC0): belfast_sunset_puresky (синий час), overcast_soil_puresky
(пасмурный день); цвет построен заново — `tools/sky/build_sky.py` → `public/hdri/moscow_*_sky.webp`.
Панорамы двора для отражений и рассеянного света (`public/hdri/moscow_dusk.*`,
`moscow_overcast.*`) отрендерены нами в Blender из простых болванок — `tools/sky/render_env.py`,
упаковка — `tools/sky/pack_env.py`. Кривая тон-маппинга — подгонка ACES Стивена Хилла (MIT, BakingLab).

## Зимний двор
Дома, деревья, машины, снег, сосульки, огоньки и карты в `public/tex/winter/` сделаны в проекте
(`tools/world/winter/`): чужих картинок и моделей нет. Кирпич, кора, асфальт и комнаты за окнами — те же,
что у осеннего двора; вечернее небо — «Небо и свет осенней Москвы».

## Шрифты

Rubik — SIL Open Font License: им нарисованы цифры на футболках (`public/models/humans/digits.webp`), самого шрифта в игре нет.
Inter — SIL Open Font License, переменный файл 5.2.5 (кириллица и латиница) из @fontsource-variable/inter,
лежит в `src/ui/fonts` вместе с лицензией. На iPhone и iPad интерфейс берёт системный шрифт — его файлов в игре нет.

## Нью-Йорк

Дома, пожарные лестницы, такси, высотки, вывески, граффити и залы витрин сделаны для игры скриптами
`tools/world/newyork/` (названия на вывесках выдуманы). Кирпич, асфальт, кора и листва — общие с осенним двором.

| Файл | Источник | Автор | Лицензия |
|---|---|---|---|
| `public/hdri/newyork_dusk_sky.webp` и панорама `newyork_dusk.*` | рисунок облаков: Industrial Sunset (Pure Sky), https://polyhaven.com/a/industrial_sunset_puresky (цвет построен заново) | Poly Haven | CC0 |
| `public/hdri/newyork_day_sky.webp` и панорама `newyork_day.*` | Kloppenheim 06 (Pure Sky), https://polyhaven.com/a/kloppenheim_06_puresky (яркость выровнена, солнце убрано) | Poly Haven | CC0 |
| `public/tex/newyork/boards_c.webp`, `boards_n.webp` (кирпичный борт) | Painted Worn Brick, https://polyhaven.com/a/painted_worn_brick (перекрашен, подтёки и бетонная крышка — свои) | Poly Haven, Dimitrios Savva | CC0 |

## Звук

Все звуки игры (`public/audio/sfx/`) собраны из настоящих записей под **CC0 1.0** (общественное
достояние: коммерция без указания авторов). Синтеза нет: только вырезка, фильтры, наложение записей
и уровень. Сборка: `python3 -I tools/audio/fetch.py <сырьё>`, затем
`python3 -I tools/audio/cook.py <сырьё> public/audio/sfx --credits docs/CREDITS.md`; проверка цифрами —
`python3 -I tools/audio/check.py public/audio/sfx`, различимость ударов — `tools/audio/measure/kinds.py`. Откуда скачан каждый исходник (зеркала на GitHub) —
`tools/audio/sources.tsv`.

Как проверена лицензия. 02.01.2027 открыта страница каждой записи с freesound.org из таблицы ниже — у всех 96 стоит
CC0 1.0 (общественное достояние). Одна запись («Pigeon» — winsx87) с сайта удалена, подтвердить её нельзя, поэтому
взлёт голубей собран заново из другой.

Остальные источники страницами не подтверждены (сайт opengameart.org из среды сборки закрыт):

- снег (OpenGameArt, qubodup и Corsica_S): «41 snow shoe steps» — CC0 видна на странице через поиск; сухой и влажный снег —
  «Public Domain Dedication or CC0» в файле info.txt рядом с записями; вороны IgnasD — в списке зеркала zuujis-cc0,
  **страницу [Crows singing](https://opengameart.org/content/crows-singing) перед релизом проверить**;
- свистки VCSL — файл LICENSE репозитория (CC0); ткань Kenney и возгласы TinyWorlds (OpenGameArt) — CC0.

Записи с CC BY, CC BY-NC, просьбой указывать автора и без ясной лицензии не берутся. Убраны при проверке:
816877 (отклик двора: у автора CC BY-NC), 422753, 345083, 859347, 585037 (у авторов смешанные лицензии, страницы не
подтверждены), 376006 (автор ставит свои условия), 245867 (голос синтезирован), 174718 (капля изображена ртом),
237329, 403764, 410866, 128233, 256310 (страницы не подтверждены, нашлась замена).

Чего не нашлось под CC0 — сейчас честная замена из похожих записей; лучше записать самим
(телефон или рекордер, 48 кГц WAV, 5–10 дублей, без музыки и голосов рядом):

1. **Мяч в штангу** — сейчас удар по стальному столбу + удар по мячу. Нужен удар мячом по трубе уличных ворот, 1–2 м.
2. **Мяч в рабицу** — сейчас удары по настоящей сетке + мяч отдельно. Нужен мяч, летящий в забор коробки, слабо и сильно.
3. **Мяч в бетонный борт** — сейчас мяч в стену + удар по камню. Нужен борт дворовой коробки.
4. **Кроссовки по мокрому асфальту бегом** — сейчас шаг по сухому асфальту + короткий влажный «чпок». Нужны 20–30 шагов бегом, микрофон у земли.
5. **Подкат по мокрому асфальту** — сейчас скольжение подошв в зале + ткань + вода. Нужны 5–6 подкатов.
6. **Мяч в перчатки вратаря** — сейчас удар по футбольному мячу + кожа бейсбольной перчатки. Нужна ловля футбольного мяча.
7. **Оклики игроков** — сейчас пять «эй» четырёх разных людей и три возгласа. Место для записей готово: сценарий —
   приложение А к `UPDATE-3-DESIGN.md`, режет `tools/audio/voices.py`; файлов нет — фразы просто молчат.
8. **Зрители 5–15 человек во дворе** — сейчас небольшие компании в помещении. Нужны «о-о», радость, хлопки на улице.
9. **Ночной двор в Москве** — сейчас чужой ночной город (срезан до низкого гула). Нужно 2–3 минуты тихого двора после дождя.

<!-- sfx:start -->
| Файл | Что это | Записи (название — автор) | Страница |
|---|---|---|---|
| `shot1.mp3` | удар: низкий толчок мяча + щелчок кожи | Soccer kicks.wav — padpad | https://freesound.org/people/padpad/sounds/515908/ |
| `shot2.mp3` | удар: низкий толчок мяча + щелчок кожи | Soccer kicks.wav — padpad | https://freesound.org/people/padpad/sounds/515908/ |
| `shot3.mp3` | удар: низкий толчок мяча + щелчок кожи | Soccer kicks.wav — padpad | https://freesound.org/people/padpad/sounds/515908/ |
| `shot4.mp3` | удар: низкий толчок мяча + щелчок кожи | Soccer Ball Kick — bittermelonheart | https://freesound.org/people/bittermelonheart/sounds/555042/ |
| `shot5.mp3` | удар: низкий толчок мяча + щелчок кожи | Soccer kicks.wav — padpad | https://freesound.org/people/padpad/sounds/515908/ |
| `shot6.mp3` | удар: низкий толчок мяча + щелчок кожи | Soccer kicks.wav — padpad | https://freesound.org/people/padpad/sounds/515908/ |
| `shot7.mp3` | удар: низкий толчок мяча + щелчок кожи | Soccer Kick.wav — musita182 | https://freesound.org/people/musita182/sounds/261267/ |
| `shot8.mp3` | удар: низкий толчок мяча + щелчок кожи | Soccer kicks.wav — padpad | https://freesound.org/people/padpad/sounds/515908/ |
| `pass1.mp3` | передача: плотный шлепок стопы по мячу | SoccerBallKick — purchasing102 | https://freesound.org/people/purchasing102/sounds/521825/ |
| `pass2.mp3` | передача: плотный шлепок стопы по мячу | Soccer kicks.wav — padpad | https://freesound.org/people/padpad/sounds/515908/ |
| `pass3.mp3` | передача: плотный шлепок стопы по мячу | SoccerBallKick — purchasing102 | https://freesound.org/people/purchasing102/sounds/521825/ |
| `pass4.mp3` | передача: плотный шлепок стопы по мячу | Soccer kicks.wav — padpad | https://freesound.org/people/padpad/sounds/515908/ |
| `pass5.mp3` | передача: плотный шлепок стопы по мячу | Soccer Kick.wav — musita182 | https://freesound.org/people/musita182/sounds/261267/ |
| `pass6.mp3` | передача: плотный шлепок стопы по мячу | Soccer kicks.wav — padpad | https://freesound.org/people/padpad/sounds/515908/ |
| `pass7.mp3` | передача: плотный шлепок стопы по мячу | Soccer kicks.wav — padpad | https://freesound.org/people/padpad/sounds/515908/ |
| `pass8.mp3` | передача: плотный шлепок стопы по мячу | Soccer kicks.wav — padpad | https://freesound.org/people/padpad/sounds/515908/ |
| `touch1.mp3` | касание при ведении: мягкий короткий тычок | Soccer kicks.wav — padpad | https://freesound.org/people/padpad/sounds/515908/ |
| `touch2.mp3` | касание при ведении: мягкий короткий тычок | SoccerBallKick — purchasing102 | https://freesound.org/people/purchasing102/sounds/521825/ |
| `touch3.mp3` | касание при ведении: мягкий короткий тычок | Soccer kicks.wav — padpad | https://freesound.org/people/padpad/sounds/515908/ |
| `touch4.mp3` | касание при ведении: мягкий короткий тычок | soccer ball bouncing on the ground OWI.wav — 1skyland | https://freesound.org/people/1skyland/sounds/543179/ |
| `touch5.mp3` | касание при ведении: мягкий короткий тычок | Soccer kicks.wav — padpad | https://freesound.org/people/padpad/sounds/515908/ |
| `touch6.mp3` | касание при ведении: мягкий короткий тычок | Soccer Kick.wav — musita182 | https://freesound.org/people/musita182/sounds/261267/ |
| `touch7.mp3` | касание при ведении: мягкий короткий тычок | Soccer kicks.wav — padpad | https://freesound.org/people/padpad/sounds/515908/ |
| `touch8.mp3` | касание при ведении: мягкий короткий тычок | Soccer kicks.wav — padpad | https://freesound.org/people/padpad/sounds/515908/ |
| `touch9.mp3` | касание при ведении: мягкий короткий тычок | Soccer ball kick — Luisa_Sanchez | https://freesound.org/people/Luisa_Sanchez/sounds/813402/ |
| `touch10.mp3` | касание при ведении: мягкий короткий тычок | soccer ball bouncing on the ground OWI.wav — 1skyland | https://freesound.org/people/1skyland/sounds/543179/ |
| `touch11.mp3` | касание при ведении: мягкий короткий тычок | Soccer kicks.wav — padpad | https://freesound.org/people/padpad/sounds/515908/ |
| `touch12.mp3` | касание при ведении: мягкий короткий тычок | Soccer Ball Kick — bittermelonheart | https://freesound.org/people/bittermelonheart/sounds/555042/ |
| `chip1.mp3` | «парашют»: чирк носка под мяч + низ | Soccer ball kick — Luisa_Sanchez<br>Shoe skids — shatterstars | https://freesound.org/people/Luisa_Sanchez/sounds/813402/<br>https://freesound.org/people/shatterstars/sounds/492071/ |
| `chip2.mp3` | «парашют»: чирк носка под мяч + низ | Soccer kicks.wav — padpad<br>Shoe skids — shatterstars | https://freesound.org/people/padpad/sounds/515908/<br>https://freesound.org/people/shatterstars/sounds/492071/ |
| `chip3.mp3` | «парашют»: чирк носка под мяч + низ | Soccer kicks.wav — padpad<br>Shoe skids — shatterstars | https://freesound.org/people/padpad/sounds/515908/<br>https://freesound.org/people/shatterstars/sounds/492071/ |
| `chip4.mp3` | «парашют»: чирк носка под мяч + низ | Soccer kicks.wav — padpad<br>Shoe skids — shatterstars | https://freesound.org/people/padpad/sounds/515908/<br>https://freesound.org/people/shatterstars/sounds/492071/ |
| `sole1.mp3` | мяч под подошвой: короткий шорох | Shoe skids — shatterstars | https://freesound.org/people/shatterstars/sounds/492071/ |
| `sole2.mp3` | мяч под подошвой: короткий шорох | Shoe skids — shatterstars | https://freesound.org/people/shatterstars/sounds/492071/ |
| `sole3.mp3` | мяч под подошвой: короткий шорох | Shoe skids — shatterstars | https://freesound.org/people/shatterstars/sounds/492071/ |
| `sole4.mp3` | мяч под подошвой: короткий шорох | Shoe skids — shatterstars | https://freesound.org/people/shatterstars/sounds/492071/ |
| `bounce1.mp3` | отскок футбольного мяча от твёрдой площадки | soccer ball bouncing on the ground OWI.wav — 1skyland<br>footstep_concrete_walking_running_scuff_clean_concrete_dry_hard-001.wav — EricsSoundschmiede | https://freesound.org/people/1skyland/sounds/543179/<br>https://freesound.org/people/EricsSoundschmiede/sounds/476697/ |
| `bounce2.mp3` | отскок футбольного мяча от твёрдой площадки | soccer ball bouncing on the ground OWI.wav — 1skyland<br>footstep_concrete_walking_running_scuff_clean_concrete_dry_hard-001.wav — EricsSoundschmiede | https://freesound.org/people/1skyland/sounds/543179/<br>https://freesound.org/people/EricsSoundschmiede/sounds/476697/ |
| `bounce3.mp3` | отскок футбольного мяча от твёрдой площадки | soccer ball bouncing on the ground OWI.wav — 1skyland<br>footstep_concrete_walking_running_scuff_clean_concrete_dry_hard-001.wav — EricsSoundschmiede | https://freesound.org/people/1skyland/sounds/543179/<br>https://freesound.org/people/EricsSoundschmiede/sounds/476697/ |
| `bounce4.mp3` | отскок футбольного мяча от твёрдой площадки | soccer ball bouncing on the ground OWI.wav — 1skyland<br>footstep_concrete_walking_running_scuff_clean_concrete_dry_hard-001.wav — EricsSoundschmiede | https://freesound.org/people/1skyland/sounds/543179/<br>https://freesound.org/people/EricsSoundschmiede/sounds/476697/ |
| `bounce5.mp3` | отскок мяча от твёрдой площадки | Soccer kicks.wav — padpad<br>footstep_concrete_walking_running_scuff_clean_concrete_dry_hard-001.wav — EricsSoundschmiede | https://freesound.org/people/padpad/sounds/515908/<br>https://freesound.org/people/EricsSoundschmiede/sounds/476697/ |
| `bounce6.mp3` | отскок мяча от твёрдой площадки | Soccer kicks.wav — padpad<br>footstep_concrete_walking_running_scuff_clean_concrete_dry_hard-001.wav — EricsSoundschmiede | https://freesound.org/people/padpad/sounds/515908/<br>https://freesound.org/people/EricsSoundschmiede/sounds/476697/ |
| `board1.mp3` | мяч в борт: бетон, камень и отзвук сетки над ним | kicking a ball against a wall OWI.wav — 1skyland<br>Footsteps_Mountain_Boots_Rock_Jump_Sequence_Mono.wav — Nox_Sound<br>Chain Link Fence - Impacts.wav — MWsfx | https://freesound.org/people/1skyland/sounds/543167/<br>https://freesound.org/people/Nox_Sound/sounds/558477/<br>https://freesound.org/people/MWsfx/sounds/575388/ |
| `board2.mp3` | мяч в борт: бетон, камень и отзвук сетки над ним | kicking a ball against a wall OWI.wav — 1skyland<br>Footsteps_Mountain_Boots_Rock_Jump_Sequence_Mono.wav — Nox_Sound<br>Chain Link Fence - Impacts.wav — MWsfx | https://freesound.org/people/1skyland/sounds/543167/<br>https://freesound.org/people/Nox_Sound/sounds/558477/<br>https://freesound.org/people/MWsfx/sounds/575388/ |
| `board3.mp3` | мяч в борт: бетон, камень и отзвук сетки над ним | kicking a ball against a wall OWI.wav — 1skyland<br>Footsteps_Mountain_Boots_Rock_Jump_Sequence_Mono.wav — Nox_Sound<br>Chain Link Fence - Impacts.wav — MWsfx | https://freesound.org/people/1skyland/sounds/543167/<br>https://freesound.org/people/Nox_Sound/sounds/558477/<br>https://freesound.org/people/MWsfx/sounds/575388/ |
| `board4.mp3` | мяч в борт: бетон, камень и отзвук сетки над ним | kicking a ball against a wall OWI.wav — 1skyland<br>Footsteps_Mountain_Boots_Rock_Jump_Sequence_Mono.wav — Nox_Sound<br>Fence Rattle 1 Front.wav — Starvolt | https://freesound.org/people/1skyland/sounds/543167/<br>https://freesound.org/people/Nox_Sound/sounds/558477/<br>https://freesound.org/people/Starvolt/sounds/189220/ |
| `fence1.mp3` | сетка-рабица: удары по настоящей сетке + мяч | Fence Rattle 1 Front.wav — Starvolt<br>Chain Link Fence - Impacts.wav — MWsfx<br>Soccer kicks.wav — padpad | https://freesound.org/people/Starvolt/sounds/189220/<br>https://freesound.org/people/MWsfx/sounds/575388/<br>https://freesound.org/people/padpad/sounds/515908/ |
| `fence2.mp3` | сетка-рабица: удары по настоящей сетке + мяч | Fence Rattle 1 Front.wav — Starvolt<br>Chain Link Fence - Impacts.wav — MWsfx<br>Soccer kicks.wav — padpad | https://freesound.org/people/Starvolt/sounds/189220/<br>https://freesound.org/people/MWsfx/sounds/575388/<br>https://freesound.org/people/padpad/sounds/515908/ |
| `fence3.mp3` | сетка-рабица: удары по настоящей сетке + мяч | Chain Link Fence - Impacts.wav — MWsfx<br>Fence rattling — Kp69606<br>Soccer kicks.wav — padpad | https://freesound.org/people/MWsfx/sounds/575388/<br>https://freesound.org/people/Kp69606/sounds/448919/<br>https://freesound.org/people/padpad/sounds/515908/ |
| `fence4.mp3` | сетка-рабица: удары по настоящей сетке + мяч | Chain Link Fence - Impacts.wav — MWsfx<br>Fence Rattle 1 Front.wav — Starvolt<br>Soccer kicks.wav — padpad | https://freesound.org/people/MWsfx/sounds/575388/<br>https://freesound.org/people/Starvolt/sounds/189220/<br>https://freesound.org/people/padpad/sounds/515908/ |
| `fence5.mp3` | сетка-рабица: удары по настоящей сетке + мяч | Chain Link Fence - Impacts.wav — MWsfx<br>Fence Rattle 1 Front.wav — Starvolt<br>Soccer kicks.wav — padpad | https://freesound.org/people/MWsfx/sounds/575388/<br>https://freesound.org/people/Starvolt/sounds/189220/<br>https://freesound.org/people/padpad/sounds/515908/ |
| `post1.mp3` | штанга: гулкий удар по стальному столбу + мяч | Rest Stop Metal Pole — yfjesse<br>Soccer kicks.wav — padpad | https://freesound.org/people/yfjesse/sounds/734237/<br>https://freesound.org/people/padpad/sounds/515908/ |
| `post2.mp3` | то же, другой тон + звон трубы | Rest Stop Metal Pole — yfjesse<br>Metal pole, assembling, disassembling, metal pipe hits with ring.wav — SpliceSound<br>Soccer kicks.wav — padpad | https://freesound.org/people/yfjesse/sounds/734237/<br>https://freesound.org/people/SpliceSound/sounds/188200/<br>https://freesound.org/people/padpad/sounds/515908/ |
| `post3.mp3` | удар по длинной трубе + столб + мяч | VSH-24-knuckle-thump-metal pipe-long — newagesoup<br>Rest Stop Metal Pole — yfjesse<br>Soccer kicks.wav — padpad | https://freesound.org/people/newagesoup/sounds/369094/<br>https://freesound.org/people/yfjesse/sounds/734237/<br>https://freesound.org/people/padpad/sounds/515908/ |
| `post4.mp3` | удар по короткой трубе + столб + мяч | VSH-25-knuckle-thump-metal pipe-short — newagesoup<br>Metal pole, assembling, disassembling, metal pipe hits with ring.wav — SpliceSound<br>Rest Stop Metal Pole — yfjesse<br>Soccer kicks.wav — padpad | https://freesound.org/people/newagesoup/sounds/369099/<br>https://freesound.org/people/SpliceSound/sounds/188200/<br>https://freesound.org/people/yfjesse/sounds/734237/<br>https://freesound.org/people/padpad/sounds/515908/ |
| `net1.mp3` | сетка футбольных ворот (запись датчиком на сетке) + шнур | soccer net — Luisa_Sanchez<br>basketball through hoop.wav — 21100495 | https://freesound.org/people/Luisa_Sanchez/sounds/816989/<br>https://freesound.org/people/21100495/sounds/655323/ |
| `net2.mp3` | то же, большее полотно | soccer net — Luisa_Sanchez<br>basketball through hoop.wav — 21100495 | https://freesound.org/people/Luisa_Sanchez/sounds/816989/<br>https://freesound.org/people/21100495/sounds/655323/ |
| `net3.mp3` | то же + ткань | soccer net — Luisa_Sanchez<br>basketball through hoop.wav — 21100495<br>RPG Audio (cloth2.ogg) — Kenney | https://freesound.org/people/Luisa_Sanchez/sounds/816989/<br>https://freesound.org/people/21100495/sounds/655323/<br>https://kenney.nl/assets/rpg-audio |
| `step1.mp3` | шаг бегом: подошва по асфальту | Footsteps boots run on asphalt — YannSauvin | https://freesound.org/people/YannSauvin/sounds/777606/ |
| `step2.mp3` | шаг бегом: подошва по асфальту | running on the street — launemax | https://freesound.org/people/launemax/sounds/249923/ |
| `step3.mp3` | шаг бегом: подошва по асфальту | Footsteps boots run on asphalt — YannSauvin | https://freesound.org/people/YannSauvin/sounds/777606/ |
| `step4.mp3` | шаг бегом: подошва по асфальту | running on the street — launemax | https://freesound.org/people/launemax/sounds/249923/ |
| `step5.mp3` | шаг бегом: подошва по асфальту | Footsteps boots run on asphalt — YannSauvin | https://freesound.org/people/YannSauvin/sounds/777606/ |
| `step6.mp3` | шаг бегом: подошва по асфальту | Footsteps boots run on asphalt — YannSauvin | https://freesound.org/people/YannSauvin/sounds/777606/ |
| `step7.mp3` | шаг бегом: подошва по асфальту | footstep_concrete_walking_running_scuff_clean_concrete_dry_hard-001.wav — EricsSoundschmiede | https://freesound.org/people/EricsSoundschmiede/sounds/476697/ |
| `step8.mp3` | шаг бегом: подошва по асфальту | footstep_concrete_walking_running_scuff_clean_concrete_dry_hard-001.wav — EricsSoundschmiede | https://freesound.org/people/EricsSoundschmiede/sounds/476697/ |
| `tack1.mp3` | мокрая подошва отлипает, 20 мс | boots_water_step_creaky_dirt_gravel.wav; Splashing Footsteps Shallow Water; Footsteps Rock - Wet boots, walk & run — EricsSoundschmiede; ChristopherJngs; Vrymaa | https://freesound.org/people/EricsSoundschmiede/sounds/454623/<br>https://freesound.org/people/ChristopherJngs/sounds/861369/<br>https://freesound.org/people/Vrymaa/sounds/770085/ |
| `tack2.mp3` | мокрая подошва отлипает, 20 мс | boots_water_step_creaky_dirt_gravel.wav; Splashing Footsteps Shallow Water; Footsteps Rock - Wet boots, walk & run — EricsSoundschmiede; ChristopherJngs; Vrymaa | https://freesound.org/people/EricsSoundschmiede/sounds/454623/<br>https://freesound.org/people/ChristopherJngs/sounds/861369/<br>https://freesound.org/people/Vrymaa/sounds/770085/ |
| `tack3.mp3` | мокрая подошва отлипает, 20 мс | boots_water_step_creaky_dirt_gravel.wav; Splashing Footsteps Shallow Water; Footsteps Rock - Wet boots, walk & run — EricsSoundschmiede; ChristopherJngs; Vrymaa | https://freesound.org/people/EricsSoundschmiede/sounds/454623/<br>https://freesound.org/people/ChristopherJngs/sounds/861369/<br>https://freesound.org/people/Vrymaa/sounds/770085/ |
| `tack4.mp3` | мокрая подошва отлипает, 20 мс | Splashing Footsteps Shallow Water — ChristopherJngs | https://freesound.org/people/ChristopherJngs/sounds/861369/ |
| `snow1.mp3` | шаг по сухому снегу | 4 dry snow steps — qubodup | https://opengameart.org/content/4-dry-snow-steps |
| `snow2.mp3` | шаг по сухому снегу | 4 dry snow steps — qubodup | https://opengameart.org/content/4-dry-snow-steps |
| `snow3.mp3` | шаг по сухому снегу | 4 dry snow steps — qubodup | https://opengameart.org/content/4-dry-snow-steps |
| `snow4.mp3` | шаг по сухому снегу | 4 dry snow steps — qubodup | https://opengameart.org/content/4-dry-snow-steps |
| `snow5.mp3` | шаг по влажному снегу | 9 wet snow steps — qubodup | https://opengameart.org/content/9-wet-snow-steps |
| `snow6.mp3` | шаг по влажному снегу | 9 wet snow steps — qubodup | https://opengameart.org/content/9-wet-snow-steps |
| `snow7.mp3` | шаг по влажному снегу | 9 wet snow steps — qubodup | https://opengameart.org/content/9-wet-snow-steps |
| `snow8.mp3` | шаг по влажному снегу | 9 wet snow steps — qubodup | https://opengameart.org/content/9-wet-snow-steps |
| `snow9.mp3` | шаг по утоптанному снегу | 41 snow shoe steps — Corsica_S; qubodup | https://opengameart.org/content/41-snow-shoe-steps |
| `snow10.mp3` | шаг по утоптанному снегу | 41 snow shoe steps — Corsica_S; qubodup | https://opengameart.org/content/41-snow-shoe-steps |
| `snow11.mp3` | шаг по утоптанному снегу | 41 snow shoe steps — Corsica_S; qubodup | https://opengameart.org/content/41-snow-shoe-steps |
| `snow12.mp3` | шаг по утоптанному снегу | 41 snow shoe steps — Corsica_S; qubodup | https://opengameart.org/content/41-snow-shoe-steps |
| `skid1.mp3` | торможение: подошва коротко чиркнула | Shoe skids — shatterstars | https://freesound.org/people/shatterstars/sounds/492071/ |
| `skid2.mp3` | торможение: подошва коротко чиркнула | Shoe skids — shatterstars | https://freesound.org/people/shatterstars/sounds/492071/ |
| `skid3.mp3` | торможение: подошва коротко чиркнула | Shoe skids — shatterstars | https://freesound.org/people/shatterstars/sounds/492071/ |
| `splash1.mp3` | брызги из лужи | boots_water_step_creaky_dirt_gravel.wav; Splashing Footsteps Shallow Water; Footsteps Rock - Wet boots, walk & run — EricsSoundschmiede; ChristopherJngs; Vrymaa | https://freesound.org/people/EricsSoundschmiede/sounds/454623/<br>https://freesound.org/people/ChristopherJngs/sounds/861369/<br>https://freesound.org/people/Vrymaa/sounds/770085/ |
| `splash2.mp3` | брызги из лужи | boots_water_step_creaky_dirt_gravel.wav; Splashing Footsteps Shallow Water; Footsteps Rock - Wet boots, walk & run — EricsSoundschmiede; ChristopherJngs; Vrymaa | https://freesound.org/people/EricsSoundschmiede/sounds/454623/<br>https://freesound.org/people/ChristopherJngs/sounds/861369/<br>https://freesound.org/people/Vrymaa/sounds/770085/ |
| `splash3.mp3` | брызги из лужи | boots_water_step_creaky_dirt_gravel.wav; Splashing Footsteps Shallow Water; Footsteps Rock - Wet boots, walk & run — EricsSoundschmiede; ChristopherJngs; Vrymaa | https://freesound.org/people/EricsSoundschmiede/sounds/454623/<br>https://freesound.org/people/ChristopherJngs/sounds/861369/<br>https://freesound.org/people/Vrymaa/sounds/770085/ |
| `splash4.mp3` | брызги из лужи | boots_water_step_creaky_dirt_gravel.wav; Splashing Footsteps Shallow Water; Footsteps Rock - Wet boots, walk & run — EricsSoundschmiede; ChristopherJngs; Vrymaa | https://freesound.org/people/EricsSoundschmiede/sounds/454623/<br>https://freesound.org/people/ChristopherJngs/sounds/861369/<br>https://freesound.org/people/Vrymaa/sounds/770085/ |
| `splash5.mp3` | брызги из лужи | boots_water_step_creaky_dirt_gravel.wav; Splashing Footsteps Shallow Water; Footsteps Rock - Wet boots, walk & run — EricsSoundschmiede; ChristopherJngs; Vrymaa | https://freesound.org/people/EricsSoundschmiede/sounds/454623/<br>https://freesound.org/people/ChristopherJngs/sounds/861369/<br>https://freesound.org/people/Vrymaa/sounds/770085/ |
| `squeak1.mp3` | скрип резиновой подошвы | sneaker squeak rubber.wav — shakaharu | https://freesound.org/people/shakaharu/sounds/88502/ |
| `squeak2.mp3` | скрип резиновой подошвы | sneaker squeak rubber.wav — shakaharu | https://freesound.org/people/shakaharu/sounds/88502/ |
| `squeak3.mp3` | скрип резиновой подошвы | sneaker squeak rubber.wav — shakaharu | https://freesound.org/people/shakaharu/sounds/88502/ |
| `squeak4.mp3` | скрип резиновой подошвы | sneaker squeak rubber.wav — shakaharu | https://freesound.org/people/shakaharu/sounds/88502/ |
| `slide1.mp3` | подкат: скольжение подошвы + ткань + касание земли | Shoe skids — shatterstars<br>RPG Audio (cloth1.ogg) — Kenney<br>Footsteps_Mountain_Boots_Rock_Jump_Sequence_Mono.wav — Nox_Sound | https://freesound.org/people/shatterstars/sounds/492071/<br>https://kenney.nl/assets/rpg-audio<br>https://freesound.org/people/Nox_Sound/sounds/558477/ |
| `slide2.mp3` | подкат: скольжение подошвы + ткань + касание земли | Shoe skids — shatterstars<br>RPG Audio (cloth2.ogg) — Kenney<br>Footsteps_Mountain_Boots_Rock_Jump_Sequence_Mono.wav — Nox_Sound | https://freesound.org/people/shatterstars/sounds/492071/<br>https://kenney.nl/assets/rpg-audio<br>https://freesound.org/people/Nox_Sound/sounds/558477/ |
| `slide3.mp3` | подкат: скольжение подошвы + ткань + касание земли | Shoe skids — shatterstars<br>RPG Audio (cloth3.ogg) — Kenney<br>Footsteps_Mountain_Boots_Rock_Jump_Sequence_Mono.wav — Nox_Sound | https://freesound.org/people/shatterstars/sounds/492071/<br>https://kenney.nl/assets/rpg-audio<br>https://freesound.org/people/Nox_Sound/sounds/558477/ |
| `bump1.mp3` | столкновение: тело + ткань | Body fall_01.wav — Adam_N<br>RPG Audio (cloth2.ogg) — Kenney | https://freesound.org/people/Adam_N/sounds/346695/<br>https://kenney.nl/assets/rpg-audio |
| `bump2.mp3` | столкновение: тело + ткань | Body fall_04.wav — Adam_N<br>RPG Audio (cloth3.ogg) — Kenney | https://freesound.org/people/Adam_N/sounds/346692/<br>https://kenney.nl/assets/rpg-audio |
| `bump3.mp3` | столкновение: тело + ткань | Body fall_03.wav — Adam_N<br>RPG Audio (cloth2.ogg) — Kenney | https://freesound.org/people/Adam_N/sounds/346693/<br>https://kenney.nl/assets/rpg-audio |
| `bump4.mp3` | столкновение: тело + ткань | Body fall_01.wav — Adam_N<br>RPG Audio (cloth1.ogg) — Kenney | https://freesound.org/people/Adam_N/sounds/346695/<br>https://kenney.nl/assets/rpg-audio |
| `bodywall1.mp3` | игрок о борт: тело + щит + сетка | Punches/hits — Wigglesworth<br>kicking a ball against a wall OWI.wav — 1skyland<br>Chain Link Fence - Impacts.wav — MWsfx | https://freesound.org/people/Wigglesworth/sounds/853588/<br>https://freesound.org/people/1skyland/sounds/543167/<br>https://freesound.org/people/MWsfx/sounds/575388/ |
| `bodywall2.mp3` | игрок о борт: тело + щит + сетка | Punches/hits — Wigglesworth<br>kicking a ball against a wall OWI.wav — 1skyland<br>Chain Link Fence - Impacts.wav — MWsfx | https://freesound.org/people/Wigglesworth/sounds/853588/<br>https://freesound.org/people/1skyland/sounds/543167/<br>https://freesound.org/people/MWsfx/sounds/575388/ |
| `bodywall3.mp3` | игрок о борт: тело + щит + сетка | Punches/hits — Wigglesworth<br>kicking a ball against a wall OWI.wav — 1skyland<br>Chain Link Fence - Impacts.wav — MWsfx | https://freesound.org/people/Wigglesworth/sounds/853588/<br>https://freesound.org/people/1skyland/sounds/543167/<br>https://freesound.org/people/MWsfx/sounds/575388/ |
| `fall1.mp3` | падение на твёрдое + ткань | Body falling to floor.wav — jmdh<br>RPG Audio (cloth2.ogg) — Kenney | https://freesound.org/people/jmdh/sounds/181177/<br>https://kenney.nl/assets/rpg-audio |
| `fall2.mp3` | падение на твёрдое + ткань | Body fall.wav — DylanTheFish<br>RPG Audio (cloth1.ogg) — Kenney | https://freesound.org/people/DylanTheFish/sounds/417994/<br>https://kenney.nl/assets/rpg-audio |
| `fall3.mp3` | падение на твёрдое + ткань | Body falling to floor.wav — jmdh<br>RPG Audio (cloth3.ogg) — Kenney | https://freesound.org/people/jmdh/sounds/181177/<br>https://kenney.nl/assets/rpg-audio |
| `fall4.mp3` | падение на твёрдое + ткань | Body falling — NeoSpica<br>RPG Audio (cloth2.ogg) — Kenney | https://freesound.org/people/NeoSpica/sounds/504617/<br>https://kenney.nl/assets/rpg-audio |
| `glove1.mp3` | мяч в перчатки: мяч + кожа перчатки | Glove Catch 1 FF014.aif — martinimeniscus<br>Soccer kicks.wav — padpad | https://freesound.org/people/martinimeniscus/sounds/164499/<br>https://freesound.org/people/padpad/sounds/515908/ |
| `glove2.mp3` | мяч в перчатки: мяч + кожа перчатки | catching a baseball glove — Luisa_Sanchez<br>Soccer kicks.wav — padpad | https://freesound.org/people/Luisa_Sanchez/sounds/816984/<br>https://freesound.org/people/padpad/sounds/515908/ |
| `glove3.mp3` | мяч в перчатки: мяч + кожа перчатки | Glove Catch 1 FF014.aif — martinimeniscus<br>SoccerBallKick — purchasing102 | https://freesound.org/people/martinimeniscus/sounds/164499/<br>https://freesound.org/people/purchasing102/sounds/521825/ |
| `glove4.mp3` | мяч в перчатки: мяч + кожа перчатки | catching a baseball glove — Luisa_Sanchez<br>Soccer kicks.wav — padpad | https://freesound.org/people/Luisa_Sanchez/sounds/816984/<br>https://freesound.org/people/padpad/sounds/515908/ |
| `breath1.mp3` | выдох бегущего | Male_Breath_Fast_Loop_Stereo.wav — Nox_Sound | https://freesound.org/people/Nox_Sound/sounds/554907/ |
| `breath2.mp3` | выдох бегущего | Male_Breath_Fast_Loop_Stereo.wav — Nox_Sound | https://freesound.org/people/Nox_Sound/sounds/554907/ |
| `breath3.mp3` | выдох бегущего | Male_Breath_Fast_Loop_Stereo.wav — Nox_Sound | https://freesound.org/people/Nox_Sound/sounds/554907/ |
| `breath4.mp3` | выдох бегущего | Male_Breath_Fast_Loop_Stereo.wav — Nox_Sound | https://freesound.org/people/Nox_Sound/sounds/554907/ |
| `grunt1.mp3` | короткий выдох-«ух» при ударе | 5 Hit Sounds + Dying — TinyWorlds | https://opengameart.org/content/5-hit-sounds-dying |
| `grunt2.mp3` | короткий выдох-«ух» при ударе | 5 Hit Sounds + Dying — TinyWorlds | https://opengameart.org/content/5-hit-sounds-dying |
| `grunt3.mp3` | короткий выдох-«ух» при ударе | 5 Hit Sounds + Dying — TinyWorlds | https://opengameart.org/content/5-hit-sounds-dying |
| `calla1.mp3` | короткий оклик «эй!» | Sadiquecat MKE600 - Greetings - Hey — Sadiquecat | https://freesound.org/people/Sadiquecat/sounds/818146/ |
| `calla2.mp3` | короткий оклик «эй!» | Male_Heyyy_01 — Artmasterrich | https://freesound.org/people/Artmasterrich/sounds/345431/ |
| `callb1.mp3` | короткий оклик «эй!» | Heyy.mp3 — JPBILLINGSLEYJR | https://freesound.org/people/JPBILLINGSLEYJR/sounds/476542/ |
| `callb2.mp3` | короткий оклик «эй!» | Voice_Man_hey_calling_far_away_shout.wav — ValentinPetiteau | https://freesound.org/people/ValentinPetiteau/sounds/557375/ |
| `callb3.mp3` | короткий оклик «эй!» | Voice_Man_hey_calling_far_away_shout.wav — ValentinPetiteau | https://freesound.org/people/ValentinPetiteau/sounds/557375/ |
| `shout1.mp3` | короткий возглас без слов | ShoutingPunches_Male — BaggoNotes | https://freesound.org/people/BaggoNotes/sounds/718967/ |
| `shout2.mp3` | короткий возглас без слов | ShoutingPunches_Male — BaggoNotes | https://freesound.org/people/BaggoNotes/sounds/718967/ |
| `shout3.mp3` | короткий возглас без слов | Yell EEEH — joseppujol | https://freesound.org/people/joseppujol/sounds/221546/ |
| `ooh1.mp3` | компания людей: «оо-о» | Crowd Oooh.wav — Adam_N | https://freesound.org/people/Adam_N/sounds/324890/ |
| `ooh2.mp3` | то же | Crowd Oooh.wav — Adam_N | https://freesound.org/people/Adam_N/sounds/324890/ |
| `ooh3.mp3` | то же | Group Ooh 1 — CHallSmith | https://freesound.org/people/CHallSmith/sounds/870650/ |
| `ooh4.mp3` | вздох небольшой компании | Crowd gasp.wav — Adam_N | https://freesound.org/people/Adam_N/sounds/324895/ |
| `cheer1.mp3` | радость небольшой компании + хлопки | small crowd cheering — HowardV<br>Applause — KentVideoProduction | https://freesound.org/people/HowardV/sounds/264377/<br>https://freesound.org/people/KentVideoProduction/sounds/199277/ |
| `cheer2.mp3` | несколько человек кричат и хлопают | Cheer 2.wav — jayfrosting | https://freesound.org/people/jayfrosting/sounds/333404/ |
| `cheer3.mp3` | около 25 человек + хлопки | Crowd.Yay.Applause.25ppl.Long.wav — jessepash<br>Applause — KentVideoProduction | https://freesound.org/people/jessepash/sounds/139973/<br>https://freesound.org/people/KentVideoProduction/sounds/199277/ |
| `cheer4.mp3` | радость группы людей | Medium crowd cheering 01 — misjoc | https://freesound.org/people/misjoc/sounds/400587/ |
| `claps1.mp3` | аплодисменты небольшого зала | Applause — KentVideoProduction | https://freesound.org/people/KentVideoProduction/sounds/199277/ |
| `claps2.mp3` | аплодисменты небольшого зала | Applause — KentVideoProduction | https://freesound.org/people/KentVideoProduction/sounds/199277/ |
| `claps3.mp3` | аплодисменты небольшого зала | Small applause — Breviceps | https://freesound.org/people/Breviceps/sounds/462362/ |
| `murmur1.mp3` | смех небольшой компании | Small Crowd Laughing — snakebarney | https://freesound.org/people/snakebarney/sounds/138112/ |
| `murmur2.mp3` | голоса вразнобой | Small crowd cheering — misjoc | https://freesound.org/people/misjoc/sounds/400590/ |
| `murmur3.mp3` | смех стихает, голоса | Small Crowd Laughing — snakebarney | https://freesound.org/people/snakebarney/sounds/138112/ |
| `whistle1.mp3` | судейский свисток с шариком, длинный | VCSL, Ball Whistle Long — Versilian Studios | https://github.com/sgossner/VCSL |
| `whistle2.mp3` | то же, короткий | VCSL, Ball Whistle Short — Versilian Studios | https://github.com/sgossner/VCSL |
| `whistle3.mp3` | свисток, резкий | Referee whistle blow, gymnasium.wav — SpliceSound | https://freesound.org/people/SpliceSound/sounds/218318/ |
| `whistle4.mp3` | свисток, короткая трель | Referee whistle sound.wav — Rosa-Orenes256 | https://freesound.org/people/Rosa-Orenes256/sounds/538422/ |
| `city1.mp3` | Москва осенью: далёкий город ночью, петля | Ambience City Quiet Night Air Tone — leonelmail | https://freesound.org/people/leonelmail/sounds/427841/ |
| `cityw1.mp3` | Москва зимой: ветер, приглушённый снегом, петля | Windy clifftop — richwise | https://freesound.org/people/richwise/sounds/640562/ |
| `cityny1.mp3` | Нью-Йорк: поток машин за домами, петля | Heavy City Traffic during Rush Hour — christos71 | https://freesound.org/people/christos71/sounds/807727/ |
| `leaves1.mp3` | порыв ветра в сухой листве | Autumn wind and dry leaves — Stek59 | https://freesound.org/people/Stek59/sounds/457318/ |
| `leaves2.mp3` | порыв ветра в сухой листве, дальше | Autumn wind and dry leaves — Stek59 | https://freesound.org/people/Stek59/sounds/457318/ |
| `leaves3.mp3` | порыв ветра в сухой листве | Autumn wind and dry leaves — Stek59 | https://freesound.org/people/Stek59/sounds/457318/ |
| `drip1.mp3` | капля в лужу | Water Drops.wav — ReiyaManor | https://freesound.org/people/ReiyaManor/sounds/351623/ |
| `drip2.mp3` | капля в лужу | Water Drops.wav — ReiyaManor | https://freesound.org/people/ReiyaManor/sounds/351623/ |
| `drip3.mp3` | капля в лужу | Water Drops.wav — ReiyaManor | https://freesound.org/people/ReiyaManor/sounds/351623/ |
| `drip4.mp3` | капля в лужу | Water Drops.wav — ReiyaManor | https://freesound.org/people/ReiyaManor/sounds/351623/ |
| `drip5.mp3` | капля с крыши | Drops falling under the roof in an old house on the top of the mountain — felix.blume | https://freesound.org/people/felix.blume/sounds/260638/ |
| `drip6.mp3` | капля с крыши | Drops falling under the roof in an old house on the top of the mountain — felix.blume | https://freesound.org/people/felix.blume/sounds/260638/ |
| `car1.mp3` | проехала машина за домами | traffic — jjjeahh | https://freesound.org/people/jjjeahh/sounds/319184/ |
| `car2.mp3` | то же | riverside traffic ambient noise — 13GPanska_Kubinova_Karolina | https://freesound.org/people/13GPanska_Kubinova_Karolina/sounds/378258/ |
| `cardoor1.mp3` | открыли дверь машины | Car door opening and closing — wafflehamster2000 | https://freesound.org/people/wafflehamster2000/sounds/714215/ |
| `cardoor2.mp3` | открыли дверь машины | Car Volvo-XC40 ext door open close — DangerLaef | https://freesound.org/people/DangerLaef/sounds/827291/ |
| `carshut1.mp3` | захлопнули дверь машины | Car door opening and closing — wafflehamster2000 | https://freesound.org/people/wafflehamster2000/sounds/714215/ |
| `carshut2.mp3` | захлопнули дверь машины | Car Volvo-XC40 ext door open close — DangerLaef | https://freesound.org/people/DangerLaef/sounds/827291/ |
| `carstop1.mp3` | заглушили мотор | car, engine, start and stop, Chevrolet Lacetti 1.4 — AlexanderChe | https://freesound.org/people/AlexanderChe/sounds/362944/ |
| `dog1.mp3` | лай собаки вдалеке | Dog barking — felix.blume | https://freesound.org/people/felix.blume/sounds/832435/ |
| `dog2.mp3` | лай собаки вдалеке | Dog barking — felix.blume | https://freesound.org/people/felix.blume/sounds/832435/ |
| `dog3.mp3` | лай собаки вдалеке | Dog barking — felix.blume | https://freesound.org/people/felix.blume/sounds/832435/ |
| `wind1.mp3` | порыв зимнего ветра | Windy clifftop — richwise | https://freesound.org/people/richwise/sounds/640562/ |
| `wind2.mp3` | порыв зимнего ветра | Windy clifftop — richwise | https://freesound.org/people/richwise/sounds/640562/ |
| `crow1.mp3` | вороны вдалеке | Crows singing — IgnasD | https://opengameart.org/content/crows-singing |
| `crow2.mp3` | вороны вдалеке | Crows singing — IgnasD | https://opengameart.org/content/crows-singing |
| `siren1.mp3` | сирена за кварталами | siren police north american distant city echo changes behind buildings — kyles | https://freesound.org/people/kyles/sounds/635741/ |
| `siren2.mp3` | сирена за кварталами | siren police north american distant city echo changes behind buildings — kyles | https://freesound.org/people/kyles/sounds/635741/ |
| `horn1.mp3` | гудок машины через улицу | Car Horn_Irritated driver stuck in traffic.wav — wanaki | https://freesound.org/people/wanaki/sounds/569613/ |
| `horn2.mp3` | гудок машины через улицу | Car Horn sound — Legnalegna55 | https://freesound.org/people/Legnalegna55/sounds/545015/ |
| `horn3.mp3` | гудок машины через улицу | Car Horn Mercury Marquis.mp3 — DigPro120 | https://freesound.org/people/DigPro120/sounds/558842/ |
| `carhit1.mp3` | мяч в кузов машины: лист металла + мяч | MTLimpt_Metal Impact Medium Bang Resonate x17 — harrisonlace<br>75 CC0 breaking / falling / hit sfx — rubberduck<br>Soccer kicks.wav — padpad | https://freesound.org/people/harrisonlace/sounds/798843/<br>https://opengameart.org/content/75-cc0-breaking-falling-hit-sfx<br>https://freesound.org/people/padpad/sounds/515908/ |
| `carhit2.mp3` | мяч в кузов машины: лист металла + мяч | MTLimpt_Metal Impact Medium Bang Resonate x17 — harrisonlace<br>75 CC0 breaking / falling / hit sfx — rubberduck<br>Soccer kicks.wav — padpad | https://freesound.org/people/harrisonlace/sounds/798843/<br>https://opengameart.org/content/75-cc0-breaking-falling-hit-sfx<br>https://freesound.org/people/padpad/sounds/515908/ |
| `carhit3.mp3` | мяч в кузов машины: лист металла + мяч | MTLimpt_Metal Impact Medium Bang Resonate x17 — harrisonlace<br>75 CC0 breaking / falling / hit sfx — rubberduck<br>Soccer kicks.wav — padpad | https://freesound.org/people/harrisonlace/sounds/798843/<br>https://opengameart.org/content/75-cc0-breaking-falling-hit-sfx<br>https://freesound.org/people/padpad/sounds/515908/ |
| `alarm1.mp3` | сигнализация: один гудок | Car Horn Honk.wav — DeVern | https://freesound.org/people/DeVern/sounds/349922/ |
| `glass1.mp3` | мяч в стекло, стекло цело: рама + дребезг + мяч | 75 CC0 breaking / falling / hit sfx — rubberduck<br>kicking a ball against a wall OWI.wav — 1skyland<br>Soccer kicks.wav — padpad | https://opengameart.org/content/75-cc0-breaking-falling-hit-sfx<br>https://freesound.org/people/1skyland/sounds/543167/<br>https://freesound.org/people/padpad/sounds/515908/ |
| `glass2.mp3` | мяч в стекло, стекло цело: рама + дребезг + мяч | 75 CC0 breaking / falling / hit sfx — rubberduck<br>kicking a ball against a wall OWI.wav — 1skyland<br>Soccer kicks.wav — padpad | https://opengameart.org/content/75-cc0-breaking-falling-hit-sfx<br>https://freesound.org/people/1skyland/sounds/543167/<br>https://freesound.org/people/padpad/sounds/515908/ |
| `smash1.mp3` | разбилось окно: стекло + осколки | Glass Break — unfa<br>Soccer kicks.wav — padpad<br>75 CC0 breaking / falling / hit sfx — rubberduck | https://freesound.org/people/unfa/sounds/221528/<br>https://freesound.org/people/padpad/sounds/515908/<br>https://opengameart.org/content/75-cc0-breaking-falling-hit-sfx |
| `smash2.mp3` | то же, другое стекло | Glass panel shattering — LukaCafuka<br>Soccer kicks.wav — padpad<br>75 CC0 breaking / falling / hit sfx — rubberduck | https://freesound.org/people/LukaCafuka/sounds/758207/<br>https://freesound.org/people/padpad/sounds/515908/<br>https://opengameart.org/content/75-cc0-breaking-falling-hit-sfx |
| `grumble1.mp3` | житель ворчит без слов | Man Grumbling.wav — KALeigh0218 | https://freesound.org/people/KALeigh0218/sounds/655877/ |
| `grumble2.mp3` | то же | Comical Grunts And Mumbles.wav — kayasavas87 | https://freesound.org/people/kayasavas87/sounds/70758/ |
| `grumble3.mp3` | то же | Human_Male_Mumble_Short_1.wav — SilentStrikeZ<br>Comical Grunts And Mumbles.wav — kayasavas87 | https://freesound.org/people/SilentStrikeZ/sounds/389644/<br>https://freesound.org/people/kayasavas87/sounds/70758/ |
| `talk1.mp3` | разговор у подъезда, женский голос, без слов | Female Gibberish — cloyen | https://freesound.org/people/cloyen/sounds/800349/ |
| `talk2.mp3` | то же, мужской голос | Man Grumbling.wav — KALeigh0218 | https://freesound.org/people/KALeigh0218/sounds/655877/ |
| `talk3.mp3` | разговор у подъезда, женский голос, без слов | Female Gibberish — cloyen | https://freesound.org/people/cloyen/sounds/800349/ |
| `talk4.mp3` | то же, мужской голос | Human_Male_Mumble_Short_1.wav — SilentStrikeZ | https://freesound.org/people/SilentStrikeZ/sounds/389644/ |
| `talk5.mp3` | разговор у подъезда, женский голос, без слов | Female Gibberish — cloyen | https://freesound.org/people/cloyen/sounds/800349/ |
| `talk6.mp3` | то же, мужской голос | Man Grumbling.wav — KALeigh0218 | https://freesound.org/people/KALeigh0218/sounds/655877/ |
| `chirp1.mp3` | машина закрыта с брелока: писк | Car Horn Honk.wav — DeVern | https://freesound.org/people/DeVern/sounds/349922/ |
| `scoldm1.mp3` | мужчина ругается из окна, без слов | Angry frustrated and disappointed - Male - Various Sounds.wav — khenshom<br>Man Grumbling.wav — KALeigh0218 | https://freesound.org/people/khenshom/sounds/527737/<br>https://freesound.org/people/KALeigh0218/sounds/655877/ |
| `scoldm2.mp3` | то же | Man Grumbling.wav — KALeigh0218<br>Angry frustrated and disappointed - Male - Various Sounds.wav — khenshom<br>Male Disgusted — kanyonwyvern | https://freesound.org/people/KALeigh0218/sounds/655877/<br>https://freesound.org/people/khenshom/sounds/527737/<br>https://freesound.org/people/kanyonwyvern/sounds/740303/ |
| `scoldm3.mp3` | то же | Man Grumbling.wav — KALeigh0218<br>Angry frustrated and disappointed - Male - Various Sounds.wav — khenshom | https://freesound.org/people/KALeigh0218/sounds/655877/<br>https://freesound.org/people/khenshom/sounds/527737/ |
| `scoldw1.mp3` | женщина ругается из окна, без слов | Female Gibberish — cloyen | https://freesound.org/people/cloyen/sounds/800349/ |
| `scoldw2.mp3` | то же | Female Gibberish — cloyen | https://freesound.org/people/cloyen/sounds/800349/ |
| `scoldw3.mp3` | то же | Female Gibberish — cloyen | https://freesound.org/people/cloyen/sounds/800349/ |
| `gaspm1.mp3` | мужчина вскрикнул | Yell EEEH — joseppujol | https://freesound.org/people/joseppujol/sounds/221546/ |
| `gaspw1.mp3` | женщина вскрикнула | surprised 'oh!'.wav — Reitanna | https://freesound.org/people/Reitanna/sounds/242677/ |
| `wail1.mp3` | полицейская машина подъезжает | Whelen Wail.wav — Jefflix | https://freesound.org/people/Jefflix/sounds/157867/ |
| `whoop1.mp3` | сирена коротко вякнула у площадки | Whelen Yelp.wav — Jefflix | https://freesound.org/people/Jefflix/sounds/157866/ |
| `flap1.mp3` | голуби взлетели | 121003 Pigeon flock fly away, wing flaps, Toronto.wav — TRP | https://freesound.org/people/TRP/sounds/616623/ |
| `flap2.mp3` | голубь взлетел | Beating wings of a pigeon — gerardcatala | https://freesound.org/people/gerardcatala/sounds/153277/ |
| `bikebell1.mp3` | звонок велосипеда: дзинь-дзинь | Bicycle Bell #3 — Joseph Sardin (BigSoundBank) | https://bigsoundbank.com/sound-s0974.html |
| `bikebell2.mp3` | звонок велосипеда | Rotating Bicycle Bell — AntumDeluge | https://freesound.org/people/AntumDeluge/sounds/188032/ |
| `yard1.mp3` | отклик внутреннего двора (импульс для реверберации) | IR balloon under-mic - Art exhibit courtyard chimney - (NT5o) — Sadiquecat | https://freesound.org/people/Sadiquecat/sounds/862006/ |
| `cityos1.mp3` | двор летним вечером: птицы, далёкий город | Russian_Courtyard_Atmos.wav — Ithrul | https://freesound.org/people/Ithrul/sounds/190041/ |
| `sparrow1.mp3` | воробьи | House sparrow.wav — straget | https://freesound.org/people/straget/sounds/404663/ |
| `sparrow2.mp3` | то же | House sparrow.wav — straget | https://freesound.org/people/straget/sounds/404663/ |
| `sparrow3.mp3` | то же | House sparrow.wav — straget | https://freesound.org/people/straget/sounds/404663/ |
| `swift1.mp3` | стрижи над двором | Isolated Swift Calls — Kinoton | https://freesound.org/people/Kinoton/sounds/478455/ |
| `swift2.mp3` | то же | Isolated Swift Calls — Kinoton | https://freesound.org/people/Kinoton/sounds/478455/ |
| `kids1.mp3` | дети играют вдалеке, слов не разобрать | Kids Playing — brunoboselli | https://freesound.org/people/brunoboselli/sounds/469613/ |
| `kids2.mp3` | то же | Kids Playing — brunoboselli | https://freesound.org/people/brunoboselli/sounds/469613/ |
| `birch1.mp3` | ветер в берёзах, зелёная листва | wind in birches — bruno.auzet | https://freesound.org/people/bruno.auzet/sounds/548235/ |
| `birch2.mp3` | то же | wind in birches — bruno.auzet | https://freesound.org/people/bruno.auzet/sounds/548235/ |
| `clink1.mp3` | звякнула пиала | TeaCup44.wav — ahill86 | https://freesound.org/people/ahill86/sounds/206171/ |
| `clink2.mp3` | то же | TeaCup44.wav — ahill86 | https://freesound.org/people/ahill86/sounds/206171/ |
| `clink3.mp3` | то же | TeaCup44.wav — ahill86 | https://freesound.org/people/ahill86/sounds/206171/ |
| `clink4.mp3` | чайник поставили на стол | Tea pot set down.mp3 — TheHiraHira | https://freesound.org/people/TheHiraHira/sounds/460243/ |
| `pour1.mp3` | наливают чай | Tea Pouring — mdayalan | https://freesound.org/people/mdayalan/sounds/240125/ |
| `porch1.mp3` | хлопнула дверь подъезда | door metal apartment building entrance — kyles | https://freesound.org/people/kyles/sounds/453962/ |
| `porch2.mp3` | то же | door metal apartment building entrance — kyles | https://freesound.org/people/kyles/sounds/453962/ |
<!-- sfx:end -->

- `public/poster.webp` — картинка на время загрузки: кадр самой игры (`scripts/shoot-poster.cjs`), чужих материалов в ней нет.
- `public/models/humans/hair.webp` — карта прядей волос, нарисована своим скриптом (`tools/humans/scripts/hair.py`).
- `public/audio/music/menu.mp3` — музыка главного меню «Courtyard Kick»: трек владельца игры, сделан в Suno; нарезка в круг — `tools/audio/music.py`.
- `public/audio/music/moscow.mp3` — музыка матча в московских дворах «Московский двор»: трек владельца игры, сделан в Suno; сложен в круг и приглушён — `tools/audio/music.py`.
- `public/audio/music/car.mp3`, `car2.mp3`, `car3.mp3` — песни из машины во дворе Москвы: присланы владельцем игры; отрывки собраны `tools/audio/music.py`.
- `public/audio/music/oskemen.mp3` — песня из машины дяди Марата в Пожарском дворе: прислана владельцем игры 02.01.2027; сложена в круг `tools/audio/music.py`. Заменить песню — положить другой файл под тем же именем.
- `public/audio/music/motor.mp3` — мотор этой машины: запись владельца игры, подготовлена `tools/audio/motor.py` (сам ролик в репозиторий не кладём).
- `public/models/world/limo.glb` — кузов этой машины: построен своим скриптом `tools/world/limo.py`, чужих моделей и товарных знаков в нём нет.
- «Пожарский двор» (Өскемен), `public/tex/oskemen/`: трава, пучки, карта газона, борта, надписи и узор нарисованы своими скриптами (`tools/world/oskemen/`). Грязь — brown_mud_03, трещины краски на бортах — peeling_painted_wall: Poly Haven (polyhaven.com), CC0. Буквы — шрифт Rubik (The Rubik Project Authors, лицензия OFL 1.1); сам шрифт в игру не входит.
- `public/hdri/oskemen*.webp` — облака: Table Mountain 2 (Pure Sky), https://polyhaven.com/a/table_mountain_2_puresky, Poly Haven, CC0; цвет заката, сопки и туман построены заново (`tools/world/oskemen/sky.py`).
- `public/models/world/oskemen.glb` и `public/tex/oskemen/{lm,ground,court_light,leaves,grass,paving}.webp` — дома, деревья, машины, площадка и запечённый свет Пожарского двора: построены и нарисованы своими скриптами (`tools/world/oskemen/`), по фотографиям владельца двор только сверялся. Марок и настоящих номеров нет.
- `public/tex/oskemen/flag.webp` — флаг Казахстана: контуры — `tools/world/oskemen/flag.svg` из пакета svg-country-flags 1.2.10, https://github.com/hampusborgos/country-flags, общественное достояние; картинку рисует `tools/world/oskemen/textures.py`.
- Жители Пожарского двора — `public/models/yardfolk/`: пять вымышленных людей и карты их одежды собраны своими скриптами (`tools/humans/scripts/yardfolk.py`) из MakeHuman, всё CC0: базовая сетка и морфы, кожа `old/middleage/young_asian_male`, `old_asian_female`, выкройки `male_casualsuit01/05/06` и `female_elegantsuit01` (только сетка и рельеф; рисунков и логотипов нет) — тот же набор `legacy-mh_system_CC0.zip`, что у футболистов. Кепки, платок, капюшон, юбка, обувь, клетка и цветы на ткани сделаны скриптами.
- `public/anim/oskemen.json` — движения жителей: записи 10_03 (замах), 13_39, 14_24, 18_12, 20_11, 22_18, 79_41, 80_31 базы CMU Graphics Lab (условия — в начале файла), собраны `scripts/motion/yard.ts`. Кисти доведены до стола, рта и борта; в прыжке руки поставлены вручную; финта без мяча в базе нет — он собран из замаха в записи удара и поставленного вручную шага.
