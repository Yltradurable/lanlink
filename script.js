// Название программы, версия, размер и файл архива задаются здесь, в одном месте.
// Меняйте значения ниже — HTML и остальные места на странице подставятся автоматически.
const SITE = {
  name: 'LanLink',
  version: '1.2.0',
  fileSize: '34,1 МБ',
  downloadFile: 'LanLink-Setup-1.2.0.exe',
  footerYear: 2026,
};

// История обновлений. Чтобы добавить новый выпуск, допишите объект в начало массива:
// скопируйте поля version, date, changes; у новой записи поставьте isNew: true,
// а у предыдущей — isNew: false. HTML при этом менять не нужно.
const CHANGELOG = [
  {
    version: '1.2.0',
    date: '18 декабря 2026',
    isNew: true,
    changes: [
      'Установщик LanLink-Setup-1.2.0.exe: скачиваете один файл, выбираете папку установки — и всё.',
      'Галочки: ярлык в меню «Пуск» (программа находится поиском Windows по названию), ярлык на рабочем столе, запуск после установки.',
      'Запись в «Параметры → Приложения → Установленные приложения»: LanLink удаляется оттуда вместе с ярлыками и данными.',
      'Установка для текущего пользователя, права администратора не нужны; установка поверх запущенного LanLink предлагает закрыть его.',
    ],
  },
  {
    version: '1.1.0',
    date: '18 декабря 2026',
    isNew: false,
    changes: [
      'Один файл LanLink.exe — Node.js устанавливать больше не нужно: ядро и интерфейс уже внутри.',
      'При запуске открывается окно приложения; ядро распаковывается в %LOCALAPPDATA%\\LanLink и останавливается после закрытия окна.',
      'Повторный запуск не создаёт второй экземпляр, а просто открывает окно.',
      'В архиве по-прежнему лежат исходники и start.vbs — для запуска из исходников и разработки.',
    ],
  },
  {
    version: '1.0.0',
    date: '18 декабря 2026',
    isNew: false,
    changes: [
      'Первый публичный выпуск.',
      'Виртуальная комната на WireGuard: хост создаёт сеть, участники подключаются по коду-приглашению.',
      'Список участников с виртуальными адресами, пингом и потерей пакетов.',
      'Чат комнаты, профили игр и запуск игры в один клик.',
      'Диагностика NAT и публичного адреса, установка WireGuard из приложения.',
    ],
  },
];

(function () {
  'use strict';

  var NAME = SITE.name;
  var VERSION = SITE.version;

  function setText(selector, value) {
    document.querySelectorAll(selector).forEach(function (el) {
      el.textContent = value;
    });
  }

  // Подставляем значения из SITE во все места разметки с data-атрибутами.
  document.title = NAME + ' — виртуальная локальная сеть для игр';
  var metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute(
      'content',
      NAME + ' — виртуальная локальная сеть для игры с друзьями через интернет. Создайте комнату, передайте код-приглашение и играйте по локальной сети без настройки роутера. Версия ' + VERSION + '.'
    );
  }

  setText('[data-site="name"]', NAME);
  setText('[data-site="version"]', VERSION);
  setText('[data-site="size"]', SITE.fileSize);
  setText('[data-site="file"]', SITE.downloadFile);
  setText('[data-site="footer"]', NAME + ' ' + VERSION + ' · ' + SITE.footerYear);

  document.querySelectorAll('[data-download]').forEach(function (link) {
    link.setAttribute('href', SITE.downloadFile);
    link.setAttribute('download', SITE.downloadFile);
  });

  document.querySelectorAll('img[alt]').forEach(function (img) {
    img.setAttribute('alt', img.getAttribute('alt').replace(/LanLink/g, NAME));
  });

  // История обновлений из массива CHANGELOG.
  var list = document.getElementById('changelog-list');
  if (list) {
    list.textContent = '';
    CHANGELOG.forEach(function (entry) {
      var article = document.createElement('article');
      article.className = 'release';

      var head = document.createElement('div');
      head.className = 'release-head';

      var ver = document.createElement('span');
      ver.className = 'release-ver';
      ver.textContent = 'v' + entry.version;
      head.appendChild(ver);

      if (entry.isNew) {
        var badge = document.createElement('span');
        badge.className = 'badge-new';
        badge.textContent = 'Новое';
        head.appendChild(badge);
      }

      if (entry.date) {
        var date = document.createElement('span');
        date.className = 'release-date';
        date.textContent = entry.date;
        head.appendChild(date);
      }

      article.appendChild(head);

      if (Array.isArray(entry.changes) && entry.changes.length) {
        var ul = document.createElement('ul');
        entry.changes.forEach(function (change) {
          var li = document.createElement('li');
          li.textContent = change;
          ul.appendChild(li);
        });
        article.appendChild(ul);
      }

      list.appendChild(article);
    });
  }
})();
