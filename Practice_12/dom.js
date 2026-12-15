// Уведомления

const notificationButton = document.getElementById(
    'notification-button'
);

const notificationPanel = document.getElementById(
    'notification-panel'
);

const notificationList = document.getElementById(
    'notification-list'
);

const notificationCount = document.getElementById(
    'notification-count'
);

const timerStatus = document.getElementById(
    'timer-status'
);

const messages = [
    'Добавлена новая модель',
    'Обновлена галерея',
    'Создан новый материал',
    'Завершён рендеринг',
    'Добавлена новая текстура',
    'Обновлена информация о проекте'
];

let count = 0;
let messageIndex = 0;
let timer;


// Добавление нового уведомления

function addNotification() {

    const item = document.createElement('li');

    item.textContent = messages[
        messageIndex % messages.length
    ];

    notificationList.prepend(item);

    messageIndex++;
    count++;

    notificationCount.textContent = count;

}


// Запуск таймера

function startNotifications() {

    clearInterval(timer);

    timer = setInterval(addNotification, 3000);

    timerStatus.textContent =
        'Новые уведомления поступают каждые 3 секунды.';

    timerStatus.classList.remove('paused');

}


// Задерживающий декоратор

function delay(func, ms) {

    let timeout;

    return function (...args) {

        clearTimeout(timeout);

        timeout = setTimeout(() => {

            func.apply(this, args);

        }, ms);

    };

}


// Возобновление уведомлений через 10 секунд

const resumeNotifications = delay(
    startNotifications,
    10000
);


// Остановка таймера

function pauseNotifications() {

    clearInterval(timer);

    timerStatus.textContent =
        'Уведомления приостановлены на 10 секунд.';

    timerStatus.classList.add('paused');

    resumeNotifications();

}


// Управление выпадающим списком

function setPanel(open) {

    notificationPanel.classList.toggle(
        'open',
        open
    );

    notificationButton.setAttribute(
        'aria-expanded',
        open
    );

}


// Нажатие на колокольчик

notificationButton.addEventListener('click', function () {

    setPanel(true);

    pauseNotifications();

});


// Открытие при наведении

const notifications = document.querySelector(
    '.notifications'
);

notifications.addEventListener('mouseenter', function () {

    setPanel(true);

});

notifications.addEventListener('mouseleave', function () {

    setPanel(false);

});


// Закрытие при нажатии вне списка

document.addEventListener('click', function (event) {

    if (!notifications.contains(event.target)) {

        setPanel(false);

    }

});

document.addEventListener('keydown', function (event) {

    if (event.key === 'Escape') {

        setPanel(false);

    }

});


// Первоначальный запуск

startNotifications();


// Динамический список задач

const taskContainer = document.getElementById(
    'task-container'
);

const emptyTasks = document.getElementById(
    'empty-tasks'
);

document.getElementById('create-list')
    .addEventListener('click', function () {

        let list = document.getElementById('task-list');

        let added = 0;

        while (true) {

            const text = prompt(
                'Введите название задачи проекта:'
            );

            if (text === null || text.trim() === '') {

                break;

            }

            if (!list) {

                list = document.createElement('ul');

                list.id = 'task-list';

                taskContainer.appendChild(list);

                emptyTasks.hidden = true;

            }

            const item = document.createElement('li');

            item.textContent = text;

            list.appendChild(item);

            added++;

        }

        if (added > 0) {

            showNotification({
                text: 'Добавлено задач: ' + added,
                className: 'success',
                top: 20,
                right: 20
            });

        }

    });


// Очистка списка

document.getElementById('clear-list')
    .addEventListener('click', function () {

        const list = document.getElementById('task-list');

        if (list) {

            list.remove();

        }

        emptyTasks.hidden = false;

        showNotification({
            text: 'Список задач очищен',
            className: 'success',
            top: 20,
            right: 20
        });

    });


// Создание временного уведомления

function showNotification(options) {

    const element = document.createElement('div');

    element.className = 'notification';

    if (options.className) {

        element.classList.add(options.className);

    }

    element.textContent = options.text;

    element.style.top = (options.top ?? 20) + 'px';

    element.style.right = (options.right ?? 20) + 'px';

    element.setAttribute('role', 'status');

    document.body.appendChild(element);

    setTimeout(function () {

        element.remove();

    }, 1500);

}


// Кнопка временного уведомления

document.getElementById('show-message')
    .addEventListener('click', function () {

        showNotification({
            text: 'Изменения успешно сохранены!',
            className: 'success',
            top: 20,
            right: 20
        });

    });