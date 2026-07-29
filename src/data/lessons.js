export const lessons = [
  {
    id: 'n5-1',
    level: 'N5',
    title: 'Приветствия и представление',
    description: 'Основные фразы приветствия, как представиться и попрощаться.',
    xp: 50,
    content: [
      { type: 'text', text: 'В японском языке есть разные формы приветствия в зависимости от времени суток и формальности.' },
      { type: 'vocab', items: [
        { jp: 'おはようございます', ru: 'Доброе утро (вежливо)', romaji: 'ohayou gozaimasu' },
        { jp: 'こんにちは', ru: 'Добрый день', romaji: 'konnichiwa' },
        { jp: 'こんばんは', ru: 'Добрый вечер', romaji: 'konbanwa' },
        { jp: 'さようなら', ru: 'До свидания', romaji: 'sayounara' },
        { jp: 'おやすみなさい', ru: 'Спокойной ночи', romaji: 'oyasuminasai' },
        { jp: 'はじめまして', ru: 'Приятно познакомиться', romaji: 'hajimemashite' },
        { jp: 'わたしは...です', ru: 'Я ... (представление)', romaji: 'watashi wa ... desu' },
      ]},
      { type: 'grammar', title: 'Структура предложения', text: 'В японском порядок слов: Субъект → Объект → Глагол. Частица は (wa) отмечает тему предложения.' },
      { type: 'example', jp: 'わたしはたなかです。', ru: 'Я Танака.', romaji: 'Watashi wa Tanaka desu.' },
    ],
    quiz: [
      { q: 'Как сказать "Доброе утро" вежливо?', options: ['こんにちは', 'おはようございます', 'こんばんは', 'さようなら'], correct: 1 },
      { q: 'Что означает "はじめまして"?', options: ['До свидания', 'Спокойной ночи', 'Приятно познакомиться', 'Добрый день'], correct: 2 },
    ]
  },
  {
    id: 'n5-2',
    level: 'N5',
    title: 'Числа и счёт',
    description: 'Японские числа от 1 до 100, системы счёта.',
    xp: 60,
    content: [
      { type: 'text', text: 'В японском есть два способа счёта: сино-японский (китайский) и ямато-котоба (родной японский).' },
      { type: 'vocab', items: [
        { jp: 'いち', ru: '1', romaji: 'ichi' },
        { jp: 'に', ru: '2', romaji: 'ni' },
        { jp: 'さん', ru: '3', romaji: 'san' },
        { jp: 'よん / し', ru: '4', romaji: 'yon / shi' },
        { jp: 'ご', ru: '5', romaji: 'go' },
        { jp: 'ろく', ru: '6', romaji: 'roku' },
        { jp: 'なな / しち', ru: '7', romaji: 'nana / shichi' },
        { jp: 'はち', ru: '8', romaji: 'hachi' },
        { jp: 'きゅう / く', ru: '9', romaji: 'kyuu / ku' },
        { jp: 'じゅう', ru: '10', romaji: 'juu' },
      ]},
    ],
    quiz: [
      { q: 'Как будет 7?', options: ['ろく', 'はち', 'なな', 'きゅう'], correct: 2 },
      { q: 'Как будет 15 (10 + 5)?', options: ['じゅうご', 'ごじゅう', 'じゅういち', 'にじゅう'], correct: 0 },
    ]
  },
  {
    id: 'n5-3',
    level: 'N5',
    title: 'Семья и родственники',
    description: 'Как называть членов семьи.',
    xp: 55,
    content: [
      { type: 'vocab', items: [
        { jp: 'かぞく', ru: 'семья', romaji: 'kazoku' },
        { jp: 'ちち', ru: 'отец (мой)', romaji: 'chichi' },
        { jp: 'はは', ru: 'мать (моя)', romaji: 'haha' },
        { jp: 'あに', ru: 'старший брат (мой)', romaji: 'ani' },
        { jp: 'あね', ru: 'старшая сестра (моя)', romaji: 'ane' },
        { jp: 'おとうと', ru: 'младший брат (мой)', romaji: 'otouto' },
        { jp: 'いもうと', ru: 'младшая сестра (моя)', romaji: 'imouto' },
      ]},
    ],
    quiz: [
      { q: 'Как сказать "семья"?', options: ['いえ', 'かぞく', 'ともだち', 'がっこう'], correct: 1 },
    ]
  },
  {
    id: 'n4-1',
    level: 'N4',
    title: 'Временные формы глаголов',
    description: 'Прошедшее, настоящее и будущее время.',
    xp: 80,
    content: [
      { type: 'grammar', title: 'Прошедшее время', text: 'Для глаголов I группы: замените последнюю う-звуку на い + ました' },
      { type: 'example', jp: 'たべました', ru: 'Я поел', romaji: 'Tabemashita' },
      { type: 'example', jp: 'いきました', ru: 'Я пошёл', romaji: 'Ikimashita' },
    ],
    quiz: [
      { q: 'Какая форма прошедшего времени от いく?', options: ['いきます', 'いきました', 'いって', 'いかない'], correct: 1 },
    ]
  },
];

export const getLessonsByLevel = (level) => lessons.filter(l => l.level === level);
export const getLessonById = (id) => lessons.find(l => l.id === id);