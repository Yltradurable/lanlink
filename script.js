// Название программы, версия, размер и файл архива задаются здесь, в одном месте.
// Меняйте значения ниже — HTML и остальные места на странице подставятся автоматически.
const SITE = {
  name: 'LanLink',
  version: '1.3.2',
  fileSize: '34,4 МБ',
  downloadFile: 'LanLink-Setup-1.3.2.exe',
  footerYear: 2026,
};

// История обновлений. Чтобы добавить новый выпуск, допишите объект в начало массива:
// скопируйте поля version, date, changes; у новой записи поставьте isNew: true,
// а у предыдущей — isNew: false. HTML при этом менять не нужно.
const CHANGELOG = [
  {
    version: '1.3.2',
    date: '18 декабря 2026',
    isNew: true,
    changes: [
      'Исправлен адрес подключения: раньше друзьям передавался случайный внешний порт STUN-проверки вместо порта WireGuard (51820). Из-за этого прямой туннель мог не установиться. Теперь в приглашении и списке участников — правильный адрес и порт WireGuard.',
      'Проверка NAT теперь идёт с того же порта, что слушает WireGuard, и внешний порт определяется точно; если порт уже занят туннелем, используется порт 51820 из настроек.',
      'MTU туннеля снижен с 1420 до 1280 — меньше риск потери больших пакетов на PPPoE, мобильном интернете и при включённом втором VPN.',
      'Пинг в списке участников считается только при установленном handshake: раньше проверка могла показывать 100% потерь, даже когда соединение ещё не установилось.',
      'Старые версии LanLink тоже совместимы: адрес участника из старого приглашения собирается с правильным портом WireGuard.',
    ],
  },
  {
    version: '1.3.1',
    date: '18 декабря 2026',
    isNew: false,
    changes: [
      'Исправлена проверка NAT: раньше она ошибочно показывала «Симметричный NAT» почти на любом роутере, потому что запросы к STUN-серверам шли с разных локальных портов. Теперь оба STUN-сервера опрашиваются с одного сокета, и предупреждение появляется только при настоящем симметричном NAT.',
      'В предупреждении о симметричном NAT теперь написано, что делать: пробросить UDP-порт 51820 на роутере (достаточно с одной стороны, лучше у хоста) или запросить у провайдера публичный IP.',
      'Если на компьютере включён Cloudflare WARP или Radmin VPN — выключите их перед игрой через LanLink: они меняют NAT на симметричный и конфликтуют с туннелем.',
    ],
  },
  {
    version: '1.3.0',
    date: '18 декабря 2026',
    isNew: false,
    changes: [
      'Собственное окно приложения: интерфейс открывается в окне LanLink с заголовком «LanLink», без адресной строки, вкладок и адреса 127.0.0.1.',
      'Окно появляется только после запуска ядра. Если ядро не ответило, вместо ошибки — экран «Запуск интерфейса LanLink…» с кнопкой «Повторить», а ядро перезапускается само.',
      'Microsoft Edge больше не нужен: интерфейс работает на WebView2 Runtime, который уже входит в Windows 10/11. Если его нет — запасной запуск в окне Edge, как раньше.',
      'Исправлена ошибка, из-за которой после установки окно могло показать «127.0.0.1 — не удаётся подключиться» и закрыться.',
      'Повторный запуск открывает уже открытое окно LanLink, а не второй экземпляр; закрыли окно — ядро останавливается.',
    ],
  },
  {
    version: '1.2.0',
    date: '18 декабря 2026',
    isNew: false,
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
