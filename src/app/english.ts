import { words } from "./words";
export type Q = {
  s: number;
  t: string;
  p: string;
  r: string;
  a: string;
  o: string[];
  h: string;
  e: string;
  d: number;
  f?: string;
};
export function make(
  s: number,
  t: string,
  p: string,
  r: string,
  opts: (number | string)[],
  h: string,
  e: string,
  d = 1,
  f?: string,
): Q {
  const o = opts.map(String),
    a = o[0];
  for (let i = o.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [o[i], o[j]] = [o[j], o[i]];
  }
  return { s, t, p, r, o, a, h, e, d, f };
}
const lessons = [
  [
    "Глагол to be",
    "В английском нельзя пропускать «быть»: I am, he/she/it is, you/we/they are. Например: I am here — я здесь.",
    "am/is/are/be",
    "I _ a student.|Я ученик.|0",
    "She _ happy.|Она счастлива.|1",
    "They _ at home.|Они дома.|2",
    "My friend _ here.|Мой друг здесь.|1",
    "We _ ready.|Мы готовы.|2",
  ],
  [
    "Местоимения",
    "Перед глаголом нужно подлежащее: I — я, she — она, we — мы, they — они. После глагола нужны формы me, her, us, them.",
    "She/Her/Hers/Herself",
    "Mia is here. _ is reading.|Мия здесь. Она читает.|0",
    "I see Mia. I see _.|Я вижу Мию. Я вижу её.|1",
    "This is Mia. _ likes music.|Это Мия. Ей нравится музыка.|0",
    "I help Mia. I help _.|Я помогаю Мие. Я помогаю ей.|1",
    "Mia has a dog. _ walks it.|У Мии собака. Она её выгуливает.|0",
  ],
  [
    "Артикли",
    "Перед одним предметом при первом упоминании ставим a перед согласным звуком и an перед гласным: a cat, an egg.",
    "a/an/many/these",
    "I need _ apple.|Мне нужно яблоко.|1",
    "She has _ dog.|У неё есть собака.|0",
    "He is _ artist.|Он художник.|1",
    "Sam has _ book.|У Сэма книга.|0",
    "It is _ old house.|Это старый дом.|1",
  ],
  [
    "Present Simple",
    "Для привычек берём начальную форму. После he, she, it добавляем -s: She plays. После does окончания нет.",
    "play/plays/playing/to play",
    "I _ tennis every day.|Я играю в теннис каждый день.|0",
    "Ben _ chess at home.|Бен играет в шахматы дома.|1",
    "The boys _ outside.|Мальчики играют на улице.|0",
    "My friend _ well.|Мой друг хорошо играет.|1",
    "Does she _ here?|Она играет здесь?|0",
  ],
  [
    "Past Simple",
    "Завершённое событие в прошлом: к обычному глаголу добавляем -ed. У неправильных своя форма: go → went.",
    "go/goes/went/going",
    "We _ home yesterday.|Мы пошли домой вчера.|2",
    "I _ there last week.|Я ходил туда на прошлой неделе.|2",
    "She _ to school every Monday.|Она ходит в школу каждый понедельник.|1",
    "They _ away in 2010.|Они уехали в 2010 году.|2",
    "Did he _ home?|Он пошёл домой? После did нужна начальная форма.|0",
  ],
  [
    "Future Simple",
    "Будущее: will + глагол без to и окончаний. I will help — я помогу.",
    "will/wills/will to/willing",
    "I _ call tomorrow.|Я позвоню завтра.|0",
    "We _ win next time.|Мы победим в следующий раз.|0",
    "She _ be there soon.|Она скоро будет там.|0",
    "Tom _ visit us next year.|Том навестит нас в следующем году.|0",
    "You _ see the result.|Ты увидишь результат.|0",
  ],
  [
    "Present Continuous",
    "Действие в процессе: am/is/are + глагол с -ing. I am reading — я сейчас читаю.",
    "am/is/are/does",
    "The cat _ sleeping now.|Кот сейчас спит.|1",
    "We _ running now.|Мы сейчас бежим.|2",
    "I _ studying now.|Я сейчас учусь.|0",
    "You _ writing a letter.|Ты пишешь письмо.|2",
    "My sister _ cooking.|Моя сестра готовит.|1",
  ],
  [
    "Предлоги времени",
    "At — точный час, on — день недели или дата, in — месяц и год. Например: at noon.",
    "at/in/on/onto",
    "We meet _ Monday.|Встречаемся в понедельник.|2",
    "School starts _ nine o’clock.|Школа начинается в девять.|0",
    "I was born _ 2010.|Я родился в 2010 году.|1",
    "It is hot _ July.|В июле жарко.|1",
    "We left _ noon.|Мы ушли в полдень.|0",
  ],
  [
    "Согласование",
    "Ориентируйся на главное слово, а не на соседнее. The box of toys is heavy: коробка одна.",
    "is/are/be/being",
    "A set of keys _ missing.|Пропал набор ключей.|0",
    "The pages of this book _ wet.|Страницы книги мокрые.|1",
    "Each of the cells _ small.|Каждая клетка мала.|0",
    "The cost of tickets _ high.|Стоимость билетов высока.|0",
    "Both of the answers _ correct.|Оба ответа верны.|1",
  ],
  [
    "Сравнения",
    "Для коротких прилагательных: -er при сравнении двух, the …-est для максимума. Tall → taller → tallest.",
    "tall/taller/tallest/tallness",
    "Ben is _ than Leo.|Бен выше Лео.|1",
    "Jo is the _ of all.|Джо выше всех.|2",
    "The tree is as _ as the tower.|Дерево такое же высокое, как башня.|0",
    "Which is _ than the wall?|Что выше стены?|1",
    "It is the _ building in town.|Это самое высокое здание в городе.|2",
  ],
  [
    "Present Perfect",
    "Результат к настоящему моменту: have/has + третья форма. She has written a book.",
    "has/have/having/is",
    "She _ just arrived.|Она только что приехала.|0",
    "I _ never seen snow.|Я никогда не видел снег.|1",
    "The birds _ flown away.|Птицы улетели.|1",
    "It _ already begun.|Это уже началось.|0",
    "We _ just eaten.|Мы только что поели.|1",
  ],
  [
    "Относительные предложения",
    "Who заменяет человека, which — предмет, where указывает место действия, whose — принадлежность.",
    "who/which/where/whose",
    "The artist _ painted this lives here.|Художник, написавший это, живёт здесь.|0",
    "The lab _ I work is small.|Лаборатория, где я работаю, мала.|2",
    "The writer _ book won spoke first.|Автор, чья книга победила, выступил первым.|3",
    "Gold, _ is a metal, conducts heat.|Золото, которое является металлом, проводит тепло.|1",
    "The city _ we met has changed.|Город, где мы встретились, изменился.|2",
  ],
  [
    "Expression of Ideas",
    "However показывает контраст, therefore — следствие, for example — конкретный пример. Сначала определи связь двух мыслей.",
    "However/Therefore/For example/Similarly",
    "It rained heavily. _, the match continued despite the storm.|Лил дождь. Матч всё равно продолжился.|0",
    "All tickets were sold. _, no seats remained available.|Все билеты проданы. Свободных мест не осталось.|1",
    "Some animals migrate. _, many geese fly south.|Некоторые животные мигрируют. Многие гуси летят на юг.|2",
    "The first sample was pure. _, the second contained impurities.|Первый образец чистый. Во втором примеси.|0",
    "The road was closed. _, we had to turn back.|Дорога закрыта. Нам пришлось вернуться.|1",
  ],
  [
    "Standard English Conventions",
    "Две самостоятельные части без союза можно соединить точкой с запятой. Одной запятой недостаточно. The sun set; we left.",
    ";/,/no punctuation/apostrophe",
    "The rain stopped_ the sky cleared.|Дождь прекратился; небо прояснилось.|0",
    "Some birds migrate_ others stay.|Некоторые птицы мигрируют; другие остаются.|0",
    "The sample was tiny_ nevertheless, the result was significant.|Образец был мал; тем не менее результат был значим.|0",
    "The engine failed_ the crew called for help.|Двигатель отказал; экипаж позвал на помощь.|0",
    "The data were incomplete_ therefore, the team waited.|Данные были неполными; поэтому команда подождала.|0",
  ],
  [
    "Условные предложения",
    "Реальное будущее: If + Present Simple, затем will. Воображаемое: If + Past Simple, затем would.",
    "will/would/will to/would to",
    "If it rains tomorrow, we _ stay home. (real plan)|Если пойдёт дождь, останемся дома.|0",
    "If I were a bird, I _ fly.|Если бы я был птицей, я бы летал.|1",
    "If the test succeeds, we _ publish next week. (real plan)|Если тест удастся, опубликуем на следующей неделе.|0",
    "If she were here now, she _ know.|Если бы она была здесь, она бы знала.|1",
    "If we had wings, we _ travel faster.|Если бы у нас были крылья, мы бы путешествовали быстрее.|1",
  ],
  [
    "Параллельные конструкции",
    "В перечислении сохраняй одинаковую грамматическую форму: reading, writing and speaking.",
    "drawing/draw/drew/to draw",
    "Mia enjoys reading, painting, and _.|Мия любит чтение, живопись и рисование.|0",
    "Students must observe, record, and _.|Ученики должны наблюдать, записывать и рисовать.|1",
    "He walked, sat down, and _ a map.|Он прошёл, сел и нарисовал карту.|2",
    "Her goals are to read, to write, and _ daily.|Её цели — читать, писать и рисовать ежедневно.|3",
    "The course involves sketching and _.|Курс включает наброски и рисование.|0",
  ],
];
export const grammar = lessons.map((x) => x[0]);
export function eng(i: number, n = 0) {
  const [t, h, opts, ...items] = lessons[i];
  const [p, r, k] = items[n % items.length].split("|"),
    o = opts.split("/"),
    a = o.splice(+k, 1)[0];
  return make(
    0,
    t,
    p.replace("_", "____"),
    r,
    [a, ...o],
    h,
    `${p.replace("_", a)} ${h} ${o.join(", ")} — не подходят к этой конструкции или смыслу.`,
    1 + Math.floor(i / 6),
  );
}
const texts =
  `Mia walks to school. Today it rains, so she takes a bus.|Why does Mia take a bus?|It is raining|She is late|She is tired|School is closed|Обычно Мия ходит пешком. Сегодня она едет из-за дождя.
Ben has two books. He gives one to Jo.|How many books does Ben keep?|One|Two|Three|None|Из двух книг Бен отдаёт одну.
Every morning Kim feeds a cat before breakfast.|What happens first?|Kim feeds a cat|Kim eats|Kim sleeps until noon|Kim leaves for work|Before означает «до»: Ким сначала кормит кота.
Ali likes music but loves painting most.|What does Ali prefer?|Painting|Music|Running|Cooking|Most — больше всего: Али предпочитает рисовать.
The library opens at nine. At eight, Lea waits outside.|Why is Lea outside?|The library is not open yet|She works outside|She forgot a book|It is too hot inside|В восемь библиотека ещё закрыта: она открывается в девять.
A new bridge shortened the trip to town from an hour to twenty minutes.|What changed?|Travel became faster|Traffic stopped|The town moved|Costs rose|Новый мост сократил время пути с часа до двадцати минут.
A plant near the window grew taller than one in a dark corner. Both received equal water.|Which factor differed?|Light exposure|Water supply|Species, explicitly|Age, explicitly|У окна больше света. Количество воды одинаково.
Nora planned to buy a bike. After checking prices, she decided to save for another month.|What can be inferred?|She likely needs more money|She dislikes bikes|She bought two bikes|Prices fell to zero|Нора решила копить ещё месяц после проверки цен.
The museum replaced long labels with brief questions. Visitors began discussing the exhibits more often.|What is the central idea?|A change encouraged conversation|Visitors avoided exhibits|Labels disappeared entirely|Admission rose|Короткие вопросы вместо длинных подписей побудили посетителей чаще обсуждать экспонаты.
The poet calls the city a sleeping giant at dawn, then describes its streets filling with voices.|What does the metaphor suggest?|The city gradually comes alive|The city is deserted forever|A giant built the streets|People avoid mornings|Спящий великан — город, который просыпается на рассвете.
Researchers expected the metal to expand. To their surprise, it retained its original size.|What does retained mean here?|Kept|Lost|Doubled|Measured|Вопреки прогнозу металл сохранил исходный размер.
Some desert beetles collect fog on their backs. The droplets then roll toward their mouths.|What function does the second sentence serve?|It explains how water reaches the mouth|It rejects the observation|It lists habitats|It introduces a rival theory|Второе предложение объясняет путь капель ко рту жуков.
A survey found that frequent readers reported less stress. Yet the authors warned that relaxed people may simply have more time to read.|Why include the warning?|Causation is uncertain|Reading always causes stress|No survey occurred|All readers are identical|Связь чтения и стресса не доказывает причинность: возможна обратная связь.
Although the manuscript lacks a date, its references to a bridge completed in 1840 establish a lower limit.|What is best supported?|The text likely dates to 1840 or later|It was written in 1800|It names the author|The bridge was never completed|Упоминание уже построенного моста задаёт нижнюю границу даты текста.
In the trial, treated plots yielded more wheat, but they also received more sunlight.|Which change would strengthen the study?|Equalize sunlight|Stop measuring yields|Use only treated plots|Remove all wheat|Чтобы отделить влияние обработки от света, освещённость надо уравнять.
Critics initially dismissed the score as repetitive. Later listeners praised the subtle variations within its recurring theme.|What contrast structures the text?|Different responses to repetition|Two unrelated composers|Two instruments|Public and private funding|Критики ругали повторы, а позже слушатели оценили тонкие вариации.
A model predicted stable shorelines. Satellite images, however, revealed steady erosion across the region.|What role do the images play?|They challenge the prediction|They confirm stability|They describe costs|They explain the model’s origin|Снимки показывают эрозию вопреки прогнозу стабильности.
To assess whether urban trees reduce heat, a team compared shaded and unshaded streets with similar traffic and paving.|Why match traffic and paving?|To limit competing explanations|To measure tree age|To maximize traffic|To eliminate shade|Сходство дорог и трафика уменьшает влияние посторонних факторов на температуру.
The historian’s account is tentative: it rests on a single fragment whose origin remains disputed.|Which word best replaces tentative?|Provisional|Certain|Lengthy|Hostile|Единственный спорный источник делает вывод предварительным, а не окончательным.
When an island lost its pollinators, fruit production fell. Hand pollination later restored yields despite unchanged soil conditions.|Which hypothesis is most supported?|Pollination limited fruit production|Soil alone determined yields|Fruit repelled insects|Hand pollination damaged crops|Урожай восстановило ручное опыление при той же почве. Это поддерживает гипотезу о дефиците опыления.`.split(
    "\n",
  );
export function read(i: number) {
  const [p, q, a, b, c, d, r] = texts[i % 20].split("|");
  return make(
    0,
    i % 20 < 8
      ? "Чтение"
      : i % 2
        ? "Craft and Structure"
        : "Information and Ideas",
    p + "\n\n" + q,
    r,
    [a, b, c, d],
    "Найди в тексте подтверждение ответа. Не добавляй фактов от себя.",
    r + " Остальные варианты не подтверждены текстом.",
    1 + Math.floor((i % 20) / 7),
  );
}
export function vocab(i: number) {
  const w = words[i % words.length];
  return make(
    2,
    "Лексика",
    w.word + " • " + w.en,
    w.tr,
    [0, 3, 7, 11].map((j) => words[(i + j) % words.length].ru),
    "Опирайся на контекст примера.",
    w.word + " — " + w.ru + ". " + w.tr,
    1 + Math.floor((i % 105) / 40),
  );
}
const order = `She reads books|Она читает книги.
They play tennis|Они играют в теннис.
Tom likes music|Том любит музыку.
We study math|Мы изучаем математику.
I need water|Мне нужна вода.
Birds build nests|Птицы строят гнёзда.
Plants need light|Растениям нужен свет.
Researchers collect data|Исследователи собирают данные.
Students ask questions|Ученики задают вопросы.
Scientists test theories|Учёные проверяют теории.`.split("\n");
const fixes =
  `He /play/ chess every Friday.|plays|He|chess|every|После he в Present Simple добавляем -s.
They /is/ at school.|are|They|at|school|С they нужна форма are.
I /has/ a book.|have|I|a|book|После I используем have, не has.
We /was/ at home yesterday.|were|We|home|yesterday|Прошедшая форма для we — were.
She bought /a/ umbrella.|an|She|bought|umbrella|Перед гласным звуком в umbrella нужен an.
Tom is /read/ a novel.|reading|Tom|is|novel|После is для действия в процессе нужен глагол с -ing.
He will /runs/ tomorrow.|run|He|will|tomorrow|После will ставим начальную форму глагола.
The two /box/ are empty.|boxes|two|are|empty|Два предмета требуют множественного числа: boxes.
We arrived /in/ noon.|at|We|arrived|noon|С точным временем noon употребляется at.
Each of the tests /were/ short.|was|Each|tests|short|Главное слово each имеет единственное число.`.split(
    "\n",
  );
export function extra(i: number) {
  if (i < 10) {
    const [s, r] = order[i].split("|"),
      [a, b, c] = s.split(" ");
    return make(
      0,
      "Порядок слов",
      `Choose the standard subject–verb–object order: ${c} / ${a} / ${b}`,
      r,
      [s, `${a} ${c} ${b}`, `${b} ${a} ${c}`, `${c} ${b} ${a}`],
      "Сначала кто, затем действие и объект.",
      `${a} — кто, ${b} — действие, ${c} — объект. Верный порядок: ${s}.`,
    );
  }
  const [s, fix, b, c, d, h] = fixes[i % 10].split("|"),
    a = s.split("/")[1];
  return make(
    0,
    "Поиск ошибок",
    "Which word must be corrected?\n" + s.replaceAll("/", ""),
    "В каком слове допущена ошибка?",
    [a, b, c, d],
    h,
    `${a} → ${fix}. ${h} ${s.replace("/" + a + "/", fix)}`,
    2,
  );
}
