// Регистрация пользователя

const registerButton = document.getElementById('register-button');
const accountResult = document.getElementById('account-result');

registerButton.addEventListener('click', function () {

    const answer = prompt(
        'Желаете пройти регистрацию на сайте?'
    );

    if (answer !== null && answer.trim().toLowerCase() === 'да') {

        alert('Круто!');

        accountResult.textContent =
            'Пользователь подтвердил регистрацию.';

    } else {

        alert('Попробуй ещё раз');

    }

});


// Вход администратора

const loginButton = document.getElementById('login-button');

loginButton.addEventListener('click', function () {

    const login = prompt('Введите логин');

    if (login === 'Админ') {

        const password = prompt('Введите пароль');

        if (password === 'Я главный') {

            alert('Здравствуйте!');

            accountResult.textContent =
                'Вы вошли как администратор.';

        } else if (password === null || password === '') {

            alert('Отменено');

        } else {

            alert('Неверный пароль');

        }

    } else if (login === null || login === '') {

        alert('Отменено');

    } else {

        alert('Я вас не знаю');

    }

});


// Кнопка Нравится

const likeButton = document.getElementById('like-button');
const likeIcon = document.getElementById('like-icon');
const likeCount = document.getElementById('like-count');

let liked = false;

likeButton.addEventListener('click', function () {

    liked = !liked;

    if (liked) {

        likeButton.classList.add('liked');
        likeIcon.textContent = '♥';
        likeCount.textContent = '1';

    } else {

        likeButton.classList.remove('liked');
        likeIcon.textContent = '♡';
        likeCount.textContent = '0';

    }

    likeButton.setAttribute('aria-pressed', liked);

});


// Рисование курсором

const drawButton = document.getElementById('draw-button');
const clearButton = document.getElementById('clear-button');
const drawingArea = document.getElementById('drawing-area');
const drawingStatus = document.getElementById('drawing-status');

let drawing = false;

drawButton.addEventListener('click', function () {

    drawing = !drawing;

    if (drawing) {

        drawButton.textContent = 'Остановить рисование';
        drawingStatus.textContent = 'Рисование включено.';

        drawButton.classList.add('active');
        drawingArea.classList.add('active');

    } else {

        drawButton.textContent = 'Начать рисование';
        drawingStatus.textContent = 'Рисование выключено.';

        drawButton.classList.remove('active');
        drawingArea.classList.remove('active');

    }

});

drawingArea.addEventListener('pointermove', function (event) {

    if (!drawing) {

        return;

    }

    const rectangle = drawingArea.getBoundingClientRect();

    const x = event.clientX - rectangle.left;
    const y = event.clientY - rectangle.top;

    const dot = document.createElement('div');

    dot.classList.add('draw-dot');

    dot.style.left = x + 'px';
    dot.style.top = y + 'px';

    drawingArea.appendChild(dot);

    if (drawingArea.querySelectorAll('.draw-dot').length > 1000) {

        drawingArea.querySelector('.draw-dot').remove();

    }

});


// Очистка рабочей области

clearButton.addEventListener('click', function () {

    document.querySelectorAll('.draw-dot').forEach(function (dot) {

        dot.remove();

    });

});