// ТИМЧАСОВІ дані замість TMDB API (задача 3).
// Функції мають ті самі назви й формат даних, що й майбутній src/services/tmdb.js,
// тому після його появи достатньо замінити імпорт на сторінках.

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';
const MOCK_DELAY_MS = 700;

const MOCK_MOVIES = [
  {
    id: 157336,
    title: 'Інтерстеллар',
    poster_path: '/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    release_date: '2014-11-05',
    vote_average: 8.5,
    runtime: 169,
    genres: [
      { id: 12, name: 'Пригоди' },
      { id: 18, name: 'Драма' },
      { id: 878, name: 'Фантастика' },
    ],
    overview:
      'Коли Земля стає непридатною для життя, група дослідників вирушає крізь червоточину, щоб знайти людству новий дім.',
    trailerKey: 'zSWdZVtXT7E',
  },
  {
    id: 155,
    title: 'Темний лицар',
    poster_path: '/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    release_date: '2008-07-16',
    vote_average: 8.5,
    runtime: 152,
    genres: [
      { id: 18, name: 'Драма' },
      { id: 28, name: 'Бойовик' },
      { id: 80, name: 'Кримінал' },
    ],
    overview:
      'Бетмен, лейтенант Гордон і прокурор Гарві Дент об’єднуються проти злочинності Ґотема, але на їхньому шляху стає Джокер.',
    trailerKey: 'EXeTwQWrcwY',
  },
  {
    id: 27205,
    title: 'Початок',
    poster_path: '/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg',
    release_date: '2010-07-15',
    vote_average: 8.4,
    runtime: 148,
    genres: [
      { id: 28, name: 'Бойовик' },
      { id: 878, name: 'Фантастика' },
    ],
    overview:
      'Злодій, що краде секрети з людських снів, отримує останнє завдання — не викрасти ідею, а впровадити її.',
    trailerKey: 'YoHD9XEInc0',
  },
  {
    id: 603,
    title: 'Матриця',
    poster_path: '/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
    release_date: '1999-03-30',
    vote_average: 8.2,
    runtime: 136,
    genres: [
      { id: 28, name: 'Бойовик' },
      { id: 878, name: 'Фантастика' },
    ],
    overview:
      'Хакер Нео дізнається, що світ навколо — симуляція, і приєднується до повстання проти машин.',
    trailerKey: 'vKQi3bBA1y8',
  },
  {
    id: 550,
    title: 'Бійцівський клуб',
    poster_path: '/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg',
    release_date: '1999-10-15',
    vote_average: 8.4,
    runtime: 139,
    genres: [{ id: 18, name: 'Драма' }],
    overview:
      'Офісний працівник, що страждає від безсоння, разом із загадковим продавцем мила створює підпільний бійцівський клуб.',
    trailerKey: null,
  },
  {
    id: 278,
    title: 'Втеча з Шоушенка',
    poster_path: '/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg',
    release_date: '1994-09-23',
    vote_average: 8.7,
    runtime: 142,
    genres: [
      { id: 18, name: 'Драма' },
      { id: 80, name: 'Кримінал' },
    ],
    overview:
      'Банкір Енді Дюфрейн, засуджений за вбивство, яке не скоював, знаходить надію та дружбу у в’язниці Шоушенк.',
    trailerKey: null,
  },
  {
    id: 238,
    title: 'Хрещений батько',
    poster_path: '/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
    release_date: '1972-03-14',
    vote_average: 8.7,
    runtime: 175,
    genres: [
      { id: 18, name: 'Драма' },
      { id: 80, name: 'Кримінал' },
    ],
    overview:
      'Історія мафіозного клану Корлеоне та молодшого сина, який неохоче стає главою родини.',
    trailerKey: null,
  },
  {
    id: 13,
    title: 'Форрест Гамп',
    poster_path: '/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg',
    release_date: '1994-06-23',
    vote_average: 8.5,
    runtime: 142,
    genres: [
      { id: 35, name: 'Комедія' },
      { id: 18, name: 'Драма' },
    ],
    overview:
      'Простодушний Форрест Гамп мимоволі стає свідком і учасником ключових подій американської історії.',
    trailerKey: null,
  },
  {
    id: 129,
    title: 'Віднесені привидами',
    poster_path: '/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg',
    release_date: '2001-07-20',
    vote_average: 8.5,
    runtime: 125,
    genres: [
      { id: 16, name: 'Анімація' },
      { id: 10751, name: 'Сімейний' },
      { id: 14, name: 'Фентезі' },
    ],
    overview:
      'Десятирічна Тіхіро потрапляє у світ духів і має врятувати батьків, перетворених на свиней.',
    trailerKey: null,
  },
  {
    id: 496243,
    title: 'Паразити',
    poster_path: '/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
    release_date: '2019-05-30',
    vote_average: 8.5,
    runtime: 133,
    genres: [
      { id: 35, name: 'Комедія' },
      { id: 53, name: 'Трилер' },
      { id: 18, name: 'Драма' },
    ],
    overview:
      'Бідна родина Кім хитрістю влаштовується на роботу до заможних Пак, але їхній план швидко виходить з-під контролю.',
    trailerKey: null,
  },
  {
    id: 680,
    title: 'Кримінальне чтиво',
    poster_path: '/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg',
    release_date: '1994-09-10',
    vote_average: 8.5,
    runtime: 154,
    genres: [
      { id: 53, name: 'Трилер' },
      { id: 80, name: 'Кримінал' },
    ],
    overview:
      'Кілька переплетених історій про гангстерів, боксера та грабіжників у Лос-Анджелесі.',
    trailerKey: null,
  },
  {
    id: 1,
    title: 'Фільм без постера',
    poster_path: null,
    release_date: '',
    vote_average: 0,
    runtime: null,
    genres: [],
    overview: '',
    trailerKey: null,
  },
];

function delay(value) {
  return new Promise((resolve) =>
    setTimeout(() => resolve(value), MOCK_DELAY_MS),
  );
}

function toListItem(movie) {
  return {
    id: movie.id,
    title: movie.title,
    poster_path: movie.poster_path,
    release_date: movie.release_date,
    vote_average: movie.vote_average,
  };
}

function findMovie(movieId) {
  const movie = MOCK_MOVIES.find((item) => item.id === Number(movieId));

  if (!movie) {
    throw new Error('Фільм не знайдено');
  }

  return movie;
}

export function getImageUrl(path, size = 'w500') {
  return path ? `${IMAGE_BASE_URL}/${size}${path}` : null;
}

export async function getTrendingMovies() {
  return delay(MOCK_MOVIES.map(toListItem));
}

export async function getMovieDetails(movieId) {
  const movie = findMovie(movieId);
  const details = {
    ...toListItem(movie),
    runtime: movie.runtime,
    genres: movie.genres,
    overview: movie.overview,
  };

  return delay(details);
}

export async function getMovieVideos(movieId) {
  const movie = findMovie(movieId);
  const videos = movie.trailerKey
    ? [
        {
          key: movie.trailerKey,
          site: 'YouTube',
          type: 'Trailer',
          name: 'Official Trailer',
        },
      ]
    : [];

  return delay(videos);
}
