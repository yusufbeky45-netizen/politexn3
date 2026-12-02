// НАВИГАЦИЯ
const header = document.getElementById('hd');
const nav = document.getElementById('nav');
const menuToggle = document.getElementById('menuToggle');

window.addEventListener('scroll', () => {
  header.classList.toggle('solid', window.scrollY > 30);
});

menuToggle.addEventListener('click', () => {
  nav.classList.toggle('open');
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});


// ПЕРЕКЛЮЧЕНИЕ ЭКСПОЗИЦИЙ
document.querySelectorAll('.tab').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(item => {
      item.classList.remove('active');
    });

    document.querySelectorAll('.exhibit-panel').forEach(panel => {
      panel.classList.remove('active');
    });

    button.classList.add('active');

    document.getElementById(button.dataset.tab)
      .classList.add('active');
  });
});


// ПРОВЕРКА ИЗОБРАЖЕНИЙ
document.querySelectorAll('.gallery img, .exhibit-image img').forEach(img => {
  img.addEventListener('error', () => {
    img.style.opacity = '0';
    img.parentElement.classList.add('no-image');
  });
});


// УВЕЛИЧЕНИЕ ФОТО
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');

document.querySelectorAll('.gallery figure').forEach(figure => {
  const img = figure.querySelector('img');

  img.addEventListener('click', () => {
    if (!img.complete || img.naturalWidth === 0) return;

    lightboxImg.src = img.src;

    lightboxCaption.textContent =
      figure.querySelector('figcaption').textContent;

    lightbox.classList.add('open');
  });
});

document.getElementById('closeLightbox').addEventListener('click', () => {
  lightbox.classList.remove('open');
});

lightbox.addEventListener('click', event => {
  if (event.target === lightbox) {
    lightbox.classList.remove('open');
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    lightbox.classList.remove('open');
  }
});


// ВИКТОРИНА — 20 ВОПРОСОВ
const questions = [
  {
    cat: 'МУЗЕЙ',
    q: 'В каком году открылся Политехнический музей Узбекистана?',
    a: ['2005', '2010', '2015', '2020'],
    c: 2,
    why: 'Музей открылся в Ташкенте в ноябре 2015 года.'
  },
  {
    cat: 'МУЗЕЙ',
    q: 'В каком городе находится музей?',
    a: ['Самарканд', 'Ташкент', 'Бухара', 'Нукус'],
    c: 1,
    why: 'Музей расположен в столице Узбекистана — Ташкенте.'
  },
  {
    cat: 'МУЗЕЙ',
    q: 'Сколько этажей указано в описании музея?',
    a: ['Один', 'Два', 'Три', 'Пять'],
    c: 1,
    why: 'В описании выделены два этажа.'
  },
  {
    cat: 'МУЗЕЙ',
    q: 'Какая организация выступила инициатором создания музея?',
    a: ['УзАвтосаноат', 'Узбекистон темир йуллари', 'NASA', 'UNESCO'],
    c: 0,
    why: 'Музей создан по инициативе АК «УзАвтосаноат».'
  },
  {
    cat: 'ИСТОРИЯ',
    q: 'Какое изобретение стало важным этапом в развитии транспорта?',
    a: ['Телефон', 'Колесо', 'Телевизор', 'Радио'],
    c: 1,
    why: 'Колесо позволило создавать повозки и перевозить грузы легче.'
  },
  {
    cat: 'ИСТОРИЯ',
    q: 'С каким именем связан Ford Model T?',
    a: ['Генри Форд', 'Никола Тесла', 'Александр Белл', 'Карл Бенц'],
    c: 0,
    why: 'Генри Форд связан с массовым производством Model T.'
  },
  {
    cat: 'ИСТОРИЯ',
    q: 'Что изменил конвейерный подход в автомобилестроении?',
    a: [
      'Сделал производство массовым',
      'Убрал двигатель',
      'Заменил колёса',
      'Отменил сборку'
    ],
    c: 0,
    why: 'Конвейер ускорил выпуск и помог сделать автомобили доступнее.'
  },
  {
    cat: 'ИСТОРИЯ',
    q: 'Какие тракторы упоминаются в историческом разделе?',
    a: [
      'Фордзон и Универсал',
      'Т-34 и Абрамс',
      'Беларус и Кировец',
      'Только современные тракторы'
    ],
    c: 0,
    why: 'В описании названы «Фордзон» и «Универсал».'
  },
  {
    cat: 'АВТОМОБИЛИ',
    q: 'Какой автомобиль представлен как миллионный в экспозиции?',
    a: ['Tico', 'Lacetti', 'Matiz', 'Orlando'],
    c: 1,
    why: 'В описании указан миллионный автомобиль — Lacetti.'
  },
  {
    cat: 'АВТОМОБИЛИ',
    q: 'Какой автомобиль можно увидеть разобранным на детали?',
    a: ['Spark', 'Чайка', 'Volkswagen Beetle', 'Ford Model T'],
    c: 0,
    why: 'В экспозиции упоминается Spark, разобранный на детали.'
  },
  {
    cat: 'АВТОМОБИЛИ',
    q: 'Что показывают макеты заводов?',
    a: [
      'Организацию производства',
      'Планеты',
      'Строение клетки',
      'Погодные явления'
    ],
    c: 0,
    why: 'Макеты помогают представить производственные площадки автопрома.'
  },
  {
    cat: 'НАУКА',
    q: 'На каком этаже находится интерактивный практикум?',
    a: ['В подвале', 'На первом', 'На втором', 'На крыше'],
    c: 2,
    why: 'Интерактивный практикум расположен на втором этаже.'
  },
  {
    cat: 'НАУКА',
    q: 'Какой экспонат связан с электрическими разрядами?',
    a: ['Катушка Тесла', 'Зеркальный лабиринт', 'Сухой бассейн', 'Макет завода'],
    c: 0,
    why: 'Катушка Тесла демонстрирует высоковольтные электрические разряды.'
  },
  {
    cat: 'НАУКА',
    q: 'Что изучают с помощью зеркального лабиринта?',
    a: ['Отражение света', 'Рост растений', 'Звук двигателя', 'Магнитные полюса'],
    c: 0,
    why: 'Зеркала отражают свет и создают множество изображений.'
  },
  {
    cat: 'НАУКА',
    q: 'Какие элементы объединяет робот?',
    a: [
      'Механику, электронику и программу',
      'Только бумагу',
      'Только двигатель',
      'Только колёса'
    ],
    c: 0,
    why: 'Робототехника соединяет механические части, электронику и программное управление.'
  },
  {
    cat: 'НАУКА',
    q: 'Что такое механика?',
    a: [
      'Раздел физики о движении и взаимодействии тел',
      'Наука о языках',
      'Изучение растений',
      'Раздел географии'
    ],
    c: 0,
    why: 'Механика изучает движение тел и силы, действующие на них.'
  },
  {
    cat: 'KIDS LAND',
    q: 'Для кого предназначена зона Kids Land?',
    a: [
      'Для маленьких посетителей',
      'Только для водителей',
      'Для сотрудников завода',
      'Для пилотов'
    ],
    c: 0,
    why: 'Kids Land — игровая и развивающая зона для детей.'
  },
  {
    cat: 'KIDS LAND',
    q: 'Что находится в Kids Land согласно описанию?',
    a: [
      'Сухой бассейн с шариками',
      'Авиационный симулятор',
      'Бассейн для плавания',
      'Кинотеатр IMAX'
    ],
    c: 0,
    why: 'В описании упоминается сухой бассейн с шариками.'
  },
  {
    cat: 'ПОСЕЩЕНИЕ',
    q: 'На какой улице находится музей согласно проекту?',
    a: ['Навои', 'Амира Темура', 'Шота Руставели', 'Бунёдкор'],
    c: 1,
    why: 'В проекте указан адрес: улица Амира Темура, 13.'
  },
  {
    cat: 'ИТОГ',
    q: 'Какие две большие темы объединяет музей?',
    a: [
      'Автомобильная история и наука',
      'Музыка и живопись',
      'Спорт и кулинария',
      'Мода и кино'
    ],
    c: 0,
    why: 'Музей объединяет историю транспорта и интерактивные научные экспонаты.'
  }
];


// ПЕРЕМЕННЫЕ ВИКТОРИНЫ
let current = 0;
let score = 0;
let answered = false;

const $ = id => document.getElementById(id);


// ПОКАЗ ВОПРОСА
function renderQuestion() {
  answered = false;

  const item = questions[current];

  $('questionCategory').textContent = item.cat;

  $('questionNumber').textContent =
    `${String(current + 1).padStart(2, '0')} / ${questions.length}`;

  $('questionText').textContent = item.q;

  $('progressText').textContent =
    `Вопрос ${current + 1} из ${questions.length}`;

  $('progressBar').style.width =
    `${current / questions.length * 100}%`;

  $('score').textContent = score;

  $('feedback').textContent = '';

  $('nextQuestion').disabled = true;

  $('nextQuestion').textContent =
    current === questions.length - 1
      ? 'Посмотреть результат →'
      : 'Следующий вопрос →';

  $('answers').innerHTML = '';

  item.a.forEach((answer, index) => {
    const button = document.createElement('button');

    button.className = 'answer';

    button.textContent =
      `${String.fromCharCode(65 + index)}. ${answer}`;

    button.addEventListener('click', () => {
      chooseAnswer(index);
    });

    $('answers').appendChild(button);
  });
}


// ПРОВЕРКА ОТВЕТА
function chooseAnswer(index) {
  if (answered) return;

  answered = true;

  const item = questions[current];

  const buttons = [...$('answers').children];

  buttons.forEach((button, i) => {
    button.disabled = true;

    if (i === item.c) {
      button.classList.add('correct');
    } else if (i === index) {
      button.classList.add('wrong');
    }
  });

  if (index === item.c) {
    score++;

    $('feedback').textContent =
      `Верно! ${item.why}`;
  } else {
    $('feedback').textContent =
      `Не совсем. Правильный ответ: ${item.a[item.c]}. ${item.why}`;
  }

  $('score').textContent = score;

  $('progressBar').style.width =
    `${(current + 1) / questions.length * 100}%`;

  $('nextQuestion').disabled = false;
}


// ПОКАЗ РЕЗУЛЬТАТА
function showResult() {
  const percent = Math.round(score / questions.length * 100);

  let message;

  if (percent >= 85) {
    message = 'Отличный результат! Ты настоящий исследователь техники.';
  } else if (percent >= 60) {
    message = 'Хорошая работа! Ты уже многое знаешь о музее.';
  } else if (percent >= 35) {
    message = 'Неплохо! Пройдись по экспозиции и попробуй ещё раз.';
  } else {
    message = 'Это только начало. Изучи разделы сайта и проверь себя снова.';
  }

  $('questionCategory').textContent = 'ТЕСТ ЗАВЕРШЁН';

  $('questionNumber').textContent = 'РЕЗУЛЬТАТ';

  $('questionText').textContent =
    `${score} из ${questions.length} баллов`;

  $('answers').innerHTML = `
    <p class="result-message">${message}</p>
    <p class="result-percent">${percent}% правильных ответов</p>
  `;

  $('feedback').textContent =
    'Ты можешь пройти викторину ещё раз и улучшить свой результат.';

  $('progressText').textContent = 'Все вопросы пройдены';

  $('progressBar').style.width = '100%';

  $('nextQuestion').disabled = false;

  $('nextQuestion').textContent = 'Пройти ещё раз ↻';

  $('nextQuestion').dataset.restart = 'true';
}


// КНОПКА СЛЕДУЮЩЕГО ВОПРОСА
$('nextQuestion').addEventListener('click', () => {
  if ($('nextQuestion').dataset.restart === 'true') {
    current = 0;
    score = 0;

    delete $('nextQuestion').dataset.restart;

    renderQuestion();
    return;
  }

  if (!answered) return;

  if (current < questions.length - 1) {
    current++;
    renderQuestion();
  } else {
    showResult();
  }
});


// ЗАПУСК ВИКТОРИНЫ
renderQuestion();