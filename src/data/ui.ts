export const UI = {
  ru: {
    skipToContent: 'Перейти к основному содержанию',
    navLabel: 'Основная навигация',
    courses: 'Курсы',
    materials: 'Материалы',
    prepositions: 'Предлоги',
    about: 'О проекте',
    readMore: 'Подробнее',
    allCourses: 'Все курсы',
    allMaterials: 'Все материалы',
    sourceNote: 'Часть материалов перенесена из текущей версии сайта.',
    futureLocales: ['ru', 'he', 'en'],
  },
} as const;

export type Locale = keyof typeof UI;
