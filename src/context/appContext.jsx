import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

const defaultState = {
  xp: 0,
  level: 1,
  streak: 0,
  lastStudyDate: null,
  completedLessons: [],
  completedQuizzes: [],
  kanjiLearned: [],
  grammarLearned: [],
  favorites: [],
  flashcards: [],
  dailyGoal: 50,
  dailyProgress: 0,
  darkMode: false,
  studyHistory: {},
  quizStats: { total: 0, correct: 0 },
};

function loadState() {
  try {
    const saved = localStorage.getItem('nihongo_state');
    if (saved) return { ...defaultState, ...JSON.parse(saved) };
  } catch {}
  return { ...defaultState };
}

function saveState(state) {
  localStorage.setItem('nihongo_state', JSON.stringify(state));
}

export function AppProvider({ children }) {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    saveState(state);
  }, [state]);

  useEffect(() => {
    const today = new Date().toDateString();
    if (state.lastStudyDate !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const isConsecutive = state.lastStudyDate === yesterday.toDateString();
      setState(s => ({
        ...s,
        lastStudyDate: today,
        dailyProgress: 0,
        streak: isConsecutive ? s.streak + 1 : 1,
      }));
    }
  }, []);

  const addXP = (amount) => {
    setState(s => {
      const newXP = s.xp + amount;
      const newLevel = Math.floor(newXP / 500) + 1;
      return {
        ...s,
        xp: newXP,
        level: newLevel,
        dailyProgress: Math.min(s.dailyGoal, s.dailyProgress + amount),
      };
    });
  };

  const completeLesson = (lessonId) => {
    setState(s => {
      if (s.completedLessons.includes(lessonId)) return s;
      return { ...s, completedLessons: [...s.completedLessons, lessonId] };
    });
  };

  const completeQuiz = (quizId, score) => {
    setState(s => ({
      ...s,
      completedQuizzes: [...s.completedQuizzes, quizId],
      quizStats: {
        total: s.quizStats.total + score.total,
        correct: s.quizStats.correct + score.correct,
      },
    }));
  };

  const learnKanji = (kanji) => {
    setState(s => {
      if (s.kanjiLearned.includes(kanji)) return s;
      return { ...s, kanjiLearned: [...s.kanjiLearned, kanji] };
    });
  };

  const learnGrammar = (id) => {
    setState(s => {
      if (s.grammarLearned.includes(id)) return s;
      return { ...s, grammarLearned: [...s.grammarLearned, id] };
    });
  };

  const toggleFavorite = (word) => {
    setState(s => {
      const exists = s.favorites.find(f => f.jp === word.jp);
      if (exists) {
        return { ...s, favorites: s.favorites.filter(f => f.jp !== word.jp) };
      }
      return { ...s, favorites: [...s.favorites, word] };
    });
  };

  const addFlashcard = (card) => {
    setState(s => {
      const exists = s.flashcards.find(f => f.front === card.front);
      if (exists) return s;
      return { ...s, flashcards: [...s.flashcards, { ...card, interval: 1, repetitions: 0, ease: 2.5, due: Date.now() }] };
    });
  };

  const updateFlashcard = (front, quality) => {
    setState(s => ({
      ...s,
      flashcards: s.flashcards.map(f => {
        if (f.front !== front) return f;
        let { interval, repetitions, ease } = f;
        if (quality >= 3) {
          if (repetitions === 0) interval = 1;
          else if (repetitions === 1) interval = 6;
          else interval = Math.round(interval * ease);
          repetitions += 1;
        } else {
          repetitions = 0;
          interval = 1;
        }
        ease = Math.max(1.3, ease + 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
        return { ...f, interval, repetitions, ease, due: Date.now() + interval * 24 * 60 * 60 * 1000 };
      }),
    }));
  };

  const toggleDarkMode = () => setState(s => ({ ...s, darkMode: !s.darkMode }));
  const setDailyGoal = (goal) => setState(s => ({ ...s, dailyGoal: goal }));

  const dueFlashcards = state.flashcards.filter(f => f.due <= Date.now());

  return (
    <AppContext.Provider value={{
      ...state,
      dueFlashcards,
      addXP,
      completeLesson,
      completeQuiz,
      learnKanji,
      learnGrammar,
      toggleFavorite,
      addFlashcard,
      updateFlashcard,
      toggleDarkMode,
      setDailyGoal,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);