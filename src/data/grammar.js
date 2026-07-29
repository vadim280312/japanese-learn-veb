export const grammarPoints = [
  {
    id: 'g1',
    pattern: '〜は〜です',
    meaning: 'X есть Y (представление, идентификация)',
    level: 'N5',
    explanation: 'Частица は отмечает тему предложения. です — связка, аналог глагола "быть".',
    examples: [
      { jp: 'わたしはがくせいです。', ru: 'Я студент.', romaji: 'Watashi wa gakusei desu.' },
      { jp: 'これはほんです。', ru: 'Это книга.', romaji: 'Kore wa hon desu.' },
    ],
    related: ['g2']
  },
  {
    id: 'g2',
    pattern: '〜ではありません / 〜じゃありません',
    meaning: 'X не есть Y (отрицание)',
    level: 'N5',
    explanation: 'Форма отрицания от です. じゃ — разговорная форма от では.',
    examples: [
      { jp: 'わたしはにほんじんではありません。', ru: 'Я не японец.', romaji: 'Watashi wa nihonjin dewa arimasen.' },
    ],
    related: ['g1']
  },
  {
    id: 'g3',
    pattern: '〜を〜ます',
    meaning: 'Делать что-то (глагол + прямое дополнение)',
    level: 'N5',
    explanation: 'Частица を отмечает прямое дополнение — объект действия глагола.',
    examples: [
      { jp: 'ごはんをたべます。', ru: 'Я ем рис/еду.', romaji: 'Gohan wo tabemasu.' },
      { jp: 'みずをのみます。', ru: 'Я пью воду.', romaji: 'Mizu wo nomimasu.' },
    ],
    related: ['g4']
  },
  {
    id: 'g4',
    pattern: '〜に〜ます',
    meaning: 'Идти/ехать куда-то, делать во сколько-то',
    level: 'N5',
    explanation: 'Частица に указывает направление движения или точное время.',
    examples: [
      { jp: 'がっこうにいきます。', ru: 'Я иду в школу.', romaji: 'Gakkou ni ikimasu.' },
      { jp: 'くじにねます。', ru: 'Я ложусь спать в 9.', romaji: 'Ku ji ni nemasu.' },
    ],
    related: ['g3']
  },
  {
    id: 'g5',
    pattern: '〜たいです',
    meaning: 'Хотеть делать что-то',
    level: 'N4',
    explanation: 'Присоединяется к основе глагола (масу-форма без ます) и выражает желание.',
    examples: [
      { jp: 'にほんにいきたいです。', ru: 'Я хочу поехать в Японию.', romaji: 'Nihon ni ikitai desu.' },
      { jp: 'すしをたべたいです。', ru: 'Я хочу есть суши.', romaji: 'Sushi wo tabetai desu.' },
    ],
    related: ['g6']
  },
  {
    id: 'g6',
    pattern: '〜ながら',
    meaning: 'Делать что-то одновременно',
    level: 'N4',
    explanation: 'Присоединяется к основе глагола (масу-форма без ます) и означает действие, совершаемое параллельно.',
    examples: [
      { jp: 'おんがくをききながらべんきょうします。', ru: 'Я учусь, слушая музыку.', romaji: 'Ongaku wo kikinagara benkyou shimasu.' },
    ],
    related: ['g5']
  },
];