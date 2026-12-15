// Массив услуг

const products = [
    {
        id: 1,
        name: '3D-моделирование',
        price: 5000,
        image: 'wireframe.svg',
        description: 'Создание трёхмерной модели объекта.'
    },
    {
        id: 2,
        name: 'Текстурирование',
        price: 3500,
        image: 'material.svg',
        description: 'Создание материалов и текстур.'
    },
    {
        id: 3,
        name: 'Визуализация',
        price: 2000,
        image: 'render.svg',
        description: 'Настройка освещения и рендеринг.'
    },
    {
        id: 4,
        name: 'Создание окружения',
        price: 8000,
        image: 'pipeline.svg',
        description: 'Разработка элементов игровой сцены.'
    },
    {
        id: 5,
        name: 'Оптимизация модели',
        price: 1500,
        image: 'wireframe.svg',
        description: 'Уменьшение количества полигонов.'
    },
    {
        id: 6,
        name: 'Разработка материалов',
        price: 2500,
        image: 'material.svg',
        description: 'Настройка реалистичных поверхностей.'
    }
];


// Массив корзины

let cart = [];

const productList = document.getElementById('product-list');
const cartList = document.getElementById('cart-list');
const cartTotal = document.getElementById('cart-total');
const cartCount = document.getElementById('cart-count');
const cartResult = document.getElementById('cart-result');


// Форматирование стоимости

function formatPrice(price) {

    return price.toLocaleString('ru-RU');

}


// Отображение каталога

function renderProducts(items) {

    productList.innerHTML = '';

    if (items.length === 0) {

        productList.innerHTML =
            '<p class="empty-message">Услуги не найдены.</p>';

        return;

    }

    items.forEach(function (product) {

        const card = document.createElement('article');

        card.className = 'product-card';

        card.innerHTML = `
            <img src="${product.image}"
                 alt="${product.name}">

            <div class="product-content">

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <p class="product-price">
                    ${formatPrice(product.price)} ₽
                </p>

                <button type="button"
                        data-id="${product.id}">
                    Добавить в корзину
                </button>

            </div>
        `;

        card.querySelector('button')
            .addEventListener('click', function () {

                addToCart(product.id);

            });

        productList.appendChild(card);

    });

}


// Добавление услуги в корзину

function addToCart(id) {

    const product = products.find(function (item) {

        return item.id === id;

    });

    if (!product) {

        return;

    }

    const existing = cart.find(function (item) {

        return item.id === id;

    });

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    cartResult.textContent =
        product.name + ' — добавлено в корзину.';

    renderCart();

}


// Удаление элемента массива

function removeFromCart(index) {

    cart.splice(index, 1);

    cartResult.textContent =
        'Услуга удалена из корзины.';

    renderCart();

}


// Замена элемента массива

function replaceItem(index) {

    const currentItem = cart[index];

    const productIndex = products.findIndex(
        function (product) {

            return product.id === currentItem.id;

        }
    );

    const nextIndex =
        (productIndex + 1) % products.length;

    const nextProduct = products[nextIndex];

    const existing = cart.find(function (item, i) {

        return item.id === nextProduct.id &&
               i !== index;

    });

    if (existing) {

        existing.quantity += currentItem.quantity;

        cart.splice(index, 1);

    } else {

        cart[index] = {
            ...nextProduct,
            quantity: currentItem.quantity
        };

    }

    cartResult.textContent =
        'Услуга заменена на: ' + nextProduct.name;

    renderCart();

}


// Изменение количества

function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    cartResult.textContent =
        'Количество услуг изменено.';

    renderCart();

}


// Очистка корзины

document.getElementById('clear-cart')
    .addEventListener('click', function () {

        cart = [];

        cartResult.textContent =
            'Корзина очищена.';

        renderCart();

    });


// Расчёт итоговой стоимости

function calculateTotal() {

    return cart.reduce(function (sum, item) {

        return sum + item.price * item.quantity;

    }, 0);

}


// Отображение корзины

function renderCart() {

    cartList.innerHTML = '';

    if (cart.length === 0) {

        cartList.innerHTML =
            '<p class="empty-message">Корзина пуста.</p>';

    }

    cart.forEach(function (item, index) {

        const row = document.createElement('article');

        row.className = 'cart-item';

        row.innerHTML = `
            <img src="${item.image}"
                 alt="${item.name}">

            <div class="cart-info">

                <h3>${item.name}</h3>

                <p>
                    ${formatPrice(item.price)} ₽ за услугу
                </p>

            </div>

            <div class="quantity-controls">

                <button class="minus"
                        type="button">−</button>

                <span class="quantity">
                    ${item.quantity}
                </span>

                <button class="plus"
                        type="button">+</button>

            </div>

            <div class="item-total">
                ${formatPrice(item.price * item.quantity)} ₽
            </div>

            <div class="cart-actions">

                <button class="replace secondary-button"
                        type="button">
                    Заменить
                </button>

                <button class="remove danger-button"
                        type="button"
                        title="Удалить услугу"
                        aria-label="Удалить услугу">
                    🗑 Удалить
                </button>

            </div>
        `;

        row.querySelector('.minus')
            .addEventListener('click', function () {

                changeQuantity(index, -1);

            });

        row.querySelector('.plus')
            .addEventListener('click', function () {

                changeQuantity(index, 1);

            });

        row.querySelector('.replace')
            .addEventListener('click', function () {

                replaceItem(index);

            });

        row.querySelector('.remove')
            .addEventListener('click', function () {

                removeFromCart(index);

            });

        cartList.appendChild(row);

    });

    cartTotal.textContent =
        formatPrice(calculateTotal());

    cartCount.textContent = cart.reduce(
        function (sum, item) {

            return sum + item.quantity;

        }, 0
    );

}


// Фильтрация массива по диапазону значений

function filterRange(arr, a, b) {

    return arr.filter(function (item) {

        const value = typeof item === 'number'
            ? item
            : item.price;

        return value >= a && value <= b;

    });

}


// Фильтр и сортировка каталога

function updateCatalog() {

    const minInput = document.getElementById('min-price');
    const maxInput = document.getElementById('max-price');

    const min = Number(minInput.value);
    const max = Number(maxInput.value);

    const order = document.getElementById(
        'sort-order'
    ).value;

    const result = document.getElementById(
        'catalog-result'
    );

    if (
        minInput.value.trim() === '' ||
        maxInput.value.trim() === '' ||
        !Number.isFinite(min) ||
        !Number.isFinite(max) ||
        min < 0 ||
        max < min
    ) {

        result.textContent =
            'Введите корректный диапазон цен.';

        return;

    }

    let filtered = filterRange(products, min, max);

    if (order === 'asc') {

        filtered.sort(function (a, b) {

            return a.price - b.price;

        });

    } else if (order === 'desc') {

        filtered.sort(function (a, b) {

            return b.price - a.price;

        });

    }

    result.textContent =
        'Найдено услуг: ' + filtered.length;

    renderProducts(filtered);

}


// Обработчики фильтра и сортировки

document.getElementById('filter-button')
    .addEventListener('click', updateCatalog);

document.getElementById('sort-order')
    .addEventListener('change', updateCatalog);

document.getElementById('reset-filter')
    .addEventListener('click', function () {

        document.getElementById('min-price').value = 0;

        document.getElementById('max-price').value = 20000;

        document.getElementById('sort-order').value =
            'default';

        updateCatalog();

    });


// Первоначальное отображение страницы

updateCatalog();

renderCart();