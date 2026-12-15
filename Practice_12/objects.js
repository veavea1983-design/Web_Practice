// Проверка объекта на наличие свойств

function isEmpty(obj) {

    for (let key in obj) {

        return false;

    }

    return true;

}


// Капча

const captchaCode = document.getElementById('captcha-code');
const captchaInput = document.getElementById('captcha-input');
const captchaResult = document.getElementById('captcha-result');

const captchaInstruction = document.getElementById(
    'captcha-instruction'
);

const submitButton = document.getElementById('submit-button');

const checkButton = document.getElementById('check-captcha');

let captcha = {};
let captchaVerified = false;


// Генерация случайного числа

function randomNumber(min, max) {

    return Math.floor(
        Math.random() * (max - min + 1)
    ) + min;

}


// Генерация буквенной капчи

function generateCaptcha() {

    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';

    let result = '';

    for (let i = 0; i < 6; i++) {

        let letters;

        if (i === 0 || (i > 1 && Math.random() > 0.5)) {

            letters = uppercase;

        } else {

            letters = lowercase;

        }

        const index = randomNumber(0, letters.length - 1);

        result += letters[index];

    }

    captcha = {
        type: 'text',
        answer: result
    };

    captchaCode.textContent = result;

    captchaInstruction.textContent =
        'Введите символы с учётом регистра.';

    resetVerification();

}


// Генерация математической капчи

function generateMathCaptcha() {

    const a = randomNumber(1, 20);
    const b = randomNumber(1, 20);

    captcha = {
        type: 'math',
        answer: a + b
    };

    captchaCode.textContent = a + ' + ' + b;

    captchaInstruction.textContent =
        'Введите сумму двух чисел.';

    resetVerification();

}


// Сброс результата проверки

function resetVerification() {

    captchaVerified = false;

    captchaInput.value = '';
    captchaInput.readOnly = false;

    submitButton.disabled = true;
    checkButton.disabled = false;

    captchaResult.textContent = '';

}


// Вывод сообщения

function showResult(element, message, success) {

    element.textContent = message;

    if (success) {

        element.className = 'success';

    } else {

        element.className = 'error';

    }

}


// Проверка ответа

checkButton.addEventListener('click', function () {

    const answer = captchaInput.value.trim();

    const userInput = {};

    if (answer !== '') {

        userInput.answer = answer;

    }

    if (isEmpty(userInput)) {

        showResult(
            captchaResult,
            'Поле ответа не должно быть пустым.',
            false
        );

        return;

    }

    let correct = false;

    if (captcha.type === 'text') {

        correct = answer === captcha.answer;

    } else {

        correct = Number(answer) === captcha.answer;

    }

    if (correct) {

        captchaVerified = true;

        submitButton.disabled = false;
        checkButton.disabled = true;
        captchaInput.readOnly = true;

        showResult(
            captchaResult,
            'Проверка успешно пройдена!',
            true
        );

    } else {

        if (captcha.type === 'text') {

            generateMathCaptcha();

            showResult(
                captchaResult,
                'Неверный ответ. Решите математический пример.',
                false
            );

        } else {

            showResult(
                captchaResult,
                'Неверная сумма. Попробуйте ещё раз.',
                false
            );

            captchaInput.value = '';

        }

    }

});


// Обновление капчи

document.getElementById('refresh-captcha')
    .addEventListener('click', generateCaptcha);


// Отправка формы

document.getElementById('registration-form')
    .addEventListener('submit', function (event) {

        event.preventDefault();

        if (!captchaVerified) {

            return;

        }

        showResult(
            document.getElementById('registration-result'),
            'Регистрация успешно пройдена!',
            true
        );

        this.reset();

        generateCaptcha();

    });

generateCaptcha();


// Конструктор накопителя

function Accumulator(startingValue) {

    this.value = startingValue;

    this.read = function () {

        const input = prompt(
            'Введите стоимость услуги:'
        );

        if (input === null || input.trim() === '') {

            return;

        }

        const number = Number(input);

        if (!Number.isFinite(number) || number < 0) {

            alert('Введите корректную стоимость.');

            return;

        }

        this.value += number;

    };

}


// Калькулятор стоимости

const accumulator = new Accumulator(0);

const totalPrice = document.getElementById('total-price');

document.getElementById('add-price')
    .addEventListener('click', function () {

        accumulator.read();

        totalPrice.textContent =
            accumulator.value.toLocaleString('ru-RU');

    });

document.getElementById('reset-price')
    .addEventListener('click', function () {

        accumulator.value = 0;

        totalPrice.textContent = '0';

    });


// Сокращение текста

function truncate(str, maxlength) {

    if (maxlength <= 0) {

        return '';

    }

    if (str.length > maxlength) {

        return str.slice(0, maxlength - 1) + '…';

    }

    return str;

}


// Сокращение описаний карточек

document.querySelectorAll('.service-card')
    .forEach(function (card) {

        const description = card.querySelector('.description');

        const button = card.querySelector('.details-button');

        const fullText = description.textContent
            .trim()
            .replace(/\s+/g, ' ');

        const shortText = truncate(fullText, 85);

        let expanded = false;

        description.textContent = shortText;

        button.addEventListener('click', function () {

            expanded = !expanded;

            if (expanded) {

                description.textContent = fullText;

                button.textContent = 'Свернуть';

            } else {

                description.textContent = shortText;

                button.textContent = 'Подробнее';

            }

        });

    });