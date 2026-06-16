// База данных товаров магазина Per4ik Shop
const products = [
    { id: 1, category: "region", icon: '<i class="fa-brands fa-steam" style="color: #66c0f4;"></i>', title: "Steam Регион (UKR | KZ | TYR)", rawPrice: 5, prices: { byn: "5 BYN", usd: "1,8$", ton: "1,4 TON" }, desc: "Официальное и безопасное изменение домашнего региона вашего аккаунта Steam на СНГ (Украина, Казахстан) или Турцию. Открывает доступ к заблокированным играм и сниженным региональным ценам. Процесс занимает до 15 минут." },
    { id: 2, category: "region", icon: '<i class="fa-brands fa-fort-awesome" style="color: #31bef3;"></i>', title: "Epic Games Регион (UKR | KZ | TYR)", rawPrice: 3, prices: { byn: "3 BYN", usd: "1$", ton: "1 TON" }, desc: "Смена региона профиля Epic Games Store. Позволяет беспрепятственно забирать бесплатные раздачи игр, покупать новинки, недоступные в вашем текущем регионе, и экономить на покупках внутриигровой валюты." },
    { id: 3, category: "region", icon: '<i class="fa-brands fa-playstation" style="color: #003087;"></i>', title: "Playstation Регион (UKR | KZ | TYR)", rawPrice: 10, prices: { byn: "10 BYN", usd: "4,5$", ton: "3,2 TON" }, desc: "Помощь в создании или переводе существующего окружения вашей консоли PlayStation (PS4/PS5) на другой рабочий регион для обхода ограничений PS Store." },
    { id: 4, category: "region", icon: '<i class="fa-brands fa-xbox" style="color: #107c10;"></i>', title: "Xbox Регион (UKR | KZ | TYR)", rawPrice: 7, prices: { byn: "7 BYN", usd: "2,9$", ton: "2,7 TON" }, desc: "Услуга по смене платежного региона учетной записи Xbox Live / Microsoft Store. С легкостью активируйте ключи Xbox Game Pass Ultimate." },
    { id: 5, category: "region", icon: '<i class="fa-brands fa-apple" style="color: #a3aaae;"></i>', title: "Apple iCloud Регион (UKR | KZ | TYR)", rawPrice: 15, prices: { byn: "15 BYN", usd: "5$", ton: "5 TON" }, desc: "Качественная настройка и перенос региона вашей учетной записи Apple ID / iCloud. Позволяет без проблем скачивать приложения и оформлять подписки." },
    
    { id: 6, category: "proxy", icon: '🔗', title: "DNS prostislavv", rawPrice: 5, prices: { byn: "5 BYN", usd: "1,9$", ton: "1,7 TON" }, desc: "Высокоскоростной и приватный DNS-сервер от prostislavv. Идеально подходит для консолей и ПК для обхода внутренних сетевых блокировок игровых серверов." },
    
    { id: 7, category: "fiz", icon: '📱', title: "Физ. номер (+1)", rawPrice: 5, prices: { byn: "5 BYN", usd: "2,9$", ton: "2,7 TON" }, desc: "Чистый физический сим-номер США (+1) под ваши любые нужды: регистрация аккаунтов Telegram, WhatsApp, Discord, Steam, OpenAI (ChatGPT)." },
    { id: 8, category: "fiz", icon: '📱', title: "Физ. номер (+234)", rawPrice: 5, prices: { byn: "5 BYN", usd: "2,9$", ton: "2,7 TON" }, desc: "Настоящий физический номер Нигерии (+234). Прекрасно подходит для создания аккаунтов и привязок в специфических игровых системах." },
    { id: 9, category: "fiz", icon: '📱', title: "Физ. номер (+7)", rawPrice: 5, prices: { byn: "5 BYN", usd: "2,9$", ton: "2,7 TON" }, desc: "Физический номер (+7). Отлично подойдет для подтверждения профилей на локальных площадках СНГ, досках объявлений, мессенджерах." },
    { id: 10, category: "fiz", icon: '📱', title: "Физ. номер (+91)", rawPrice: 5, prices: { byn: "5 BYN", usd: "2,9$", ton: "2,7 TON" }, desc: "Физический номер Индии (+91). Свежие, неиспользованные ранее в базах данных номера для моментальной активации любых нужных вам подписок." },
    
    { id: 11, category: "other", icon: '✍️', title: "Ручение", rawPrice: 7, prices: { byn: "7 BYN", usd: "3,9$", ton: "3,7 TON" }, desc: "Индивидуальная ручная работа по вашему ТЗ или персональная помощь в решении нестандартных игровых и технических проблем от администрации Per4ik Shop." },
    { id: 12, category: "other", icon: '🎁', title: "Тутор на визуал подарки", rawPrice: 1, prices: { byn: "1 BYN", usd: "0,3$", ton: "0,1 TON" }, desc: "Пошаговый подробный текстовый и видео-гайд о том, как делать красивые визуальные подарки и кастомное оформление профилей в мессенджерах." }
];

// Массив добавленных в корзину товаров
let cartArray = [];
let currentSelectedProduct = null; 

// Отрисовка витрины
function renderProducts(filter) {
    const container = document.getElementById('products-container');
    if (!container) return;
    container.innerHTML = ''; 

    const filteredItems = products.filter(item => item.category === filter);

    filteredItems.forEach((item, index) => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        card.style.animationDelay = `${index * 0.05}s`;
        card.setAttribute('onclick', `openProductDetails(${item.id})`);

        card.innerHTML = `
            <div class="product-img">${item.icon}</div>
            <div class="product-info">
                <h3 class="product-title">${item.title}</h3>
                <div class="product-prices">
                    <div class="price-row"><span>BYN:</span><span class="price-val">${item.prices.byn}</span></div>
                    <div class="price-row"><span>USD ($):</span><span class="price-val">${item.prices.usd}</span></div>
                    <div class="price-row"><span>TON:</span><span class="price-val">${item.prices.ton}</span></div>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

function switchTab(event, category) {
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    if(event) event.currentTarget.classList.add('active');

    backToShop();
    renderProducts(category);
}

function openProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    currentSelectedProduct = product;

    document.getElementById('shop-view').classList.add('hidden');
    document.getElementById('cart-view').classList.add('hidden');
    document.getElementById('details-view').classList.remove('hidden');

    document.getElementById('detail-icon-zone').innerHTML = product.icon;
    document.getElementById('detail-title').innerText = product.title;
    document.getElementById('detail-text-content').innerText = product.desc;
    document.getElementById('detail-action-price').innerText = product.prices.byn;

    document.getElementById('detail-prices-list').innerHTML = `
        <div class="price-row" style="font-size:16px;"><span>Белорусский рубль (BYN):</span><span class="price-val">${product.prices.byn}</span></div>
        <div class="price-row" style="font-size:16px;"><span>Доллар США (USD $):</span><span class="price-val">${product.prices.usd}</span></div>
        <div class="price-row" style="font-size:16px;"><span>Криптовалюта TON:</span><span class="price-val">${product.prices.ton}</span></div>
    `;
}

function backToShop() {
    document.getElementById('details-view').classList.add('hidden');
    document.getElementById('cart-view').classList.add('hidden');
    document.getElementById('shop-view').classList.remove('hidden');
}

// ДОБАВЛЕНИЕ В КОРЗИНУ
function handleAddToCart() {
    if (!currentSelectedProduct) return;
    
    cartArray.push(currentSelectedProduct);
    updateCartWidget();

    // Эффект вспышки виджета корзины
    const widget = document.querySelector('.cart-widget');
    widget.style.borderColor = '#00ff66';
    setTimeout(() => { widget.style.borderColor = '#1f293d'; }, 300);
}

// ОБНОВЛЕНИЕ СЧЕТЧИКОВ В ШАПКЕ
function updateCartWidget() {
    const count = cartArray.length;
    const total = cartArray.reduce((sum, item) => sum + item.rawPrice, 0);

    document.getElementById('cart-count').innerText = `Товаров: ${count}`;
    document.getElementById('cart-total').innerText = `${total} BYN`;
}

// ОТКРЫТИЕ СТРАНИЦЫ КОРЗИНЫ
function openCartView() {
    document.getElementById('shop-view').classList.add('hidden');
    document.getElementById('details-view').classList.add('hidden');
    document.getElementById('cart-view').classList.remove('hidden');

    // Снимаем активные классы со всех боковых вкладок
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));

    renderCartItems();
}

// РЕНДЕР ТОВАРОВ ВНУТРИ КОРЗИНЫ С КРЕСТИКОМ УДАЛЕНИЯ
function renderCartItems() {
    const container = document.getElementById('cart-items-container');
    container.innerHTML = '';

    if (cartArray.length === 0) {
        container.innerHTML = '<div style="padding: 30px; text-align: center; color: var(--text-muted);">Ваша корзина пока пуста. Добавьте товары из каталога!</div>';
    } else {
        cartArray.forEach((item, index) => {
            const row = document.createElement('div');
            row.classList.add('cart-item-row');
            row.innerHTML = `
                <div class="item-img">${item.icon}</div>
                <div class="item-details">
                    <h4>${item.title}</h4>
                    <p>${item.prices.byn} / ${item.prices.usd} / ${item.prices.ton}</p>
                </div>
                <button class="remove-item-btn" onclick="removeCartItem(${index})">&times;</button>
            `;
            container.appendChild(row);
        });
    }

    // Обновляем правый чек заказа в корзине
    const count = cartArray.length;
    const total = cartArray.reduce((sum, item) => sum + item.rawPrice, 0);

    document.getElementById('summary-count').innerText = `${count} шт.`;
    document.getElementById('summary-total').innerText = `${total} BYN`;
}

// УДАЛЕНИЕ ИЗ КОРЗИНЫ НА КРЕСТИК
function removeCartItem(index) {
    cartArray.splice(index, 1);
    updateCartWidget();
    renderCartItems();
}

// УПРАВЛЕНИЕ ОКНОМ ОПЛАТЫ
function openCheckoutModal() {
    if(cartArray.length === 0) {
        alert("Добавьте хотя бы один товар в корзину для совершения оплаты!");
        return;
    }
    document.getElementById('checkout-modal').classList.remove('hidden');
}

function closeCheckoutModal() {
    document.getElementById('checkout-modal').classList.add('hidden');
    document.getElementById('payment-instruction').classList.add('hidden');
}

// ИНСТРУКЦИЯ К ОПЛАТЕ ПРИ ВЫБОРЕ ВАЛЮТЫ
function selectCurrency(currency) {
    const totalBYN = cartArray.reduce((sum, item) => sum + item.rawPrice, 0);
    const instructionBox = document.getElementById('payment-instruction');
    const instructionText = document.getElementById('instruction-text');
    
    instructionBox.classList.remove('hidden');

    // Формируем список названий для сообщения в ТГ
    const titlesList = cartArray.map(item => `- ${item.title}`).join('\n');

    if(currency === 'BYN') {
        instructionText.innerText = `Вы выбрали оплату в BYN.\n\nИтоговая сумма перевода: ${totalBYN} BYN.\n\nДля завершения заказа, пожалуйста, перейдите по ссылке ниже и отправьте список ваших товаров администратору. Вам будут высланы реквизиты карты для перевода.`;
    } else if(currency === 'USD') {
        const estUSD = (totalBYN / 2.7).toFixed(1);
        instructionText.innerText = `Вы выбрали оплату в USD.\n\nОриентировочная сумма к переводу: ~$${estUSD}.\n\nДля совершения транзакции перейдите в диалог ниже. Администратор предоставит актуальный кошелек / карту для международных переводов.`;
    } else if(currency === 'TON') {
        const estTON = (totalBYN / 3.5).toFixed(1);
        instructionText.innerText = `Вы выбрали оплату в TON.\n\nОриентировочная сумма к переводу: ~${estTON} TON.\n\nНажмите кнопку ниже, отправьте список ваших товаров в ЛС. Администратор скинет точный Crypto-адрес вашего счета для перевода TON-коинов.`;
    }
    
    // Переопределяем ссылку для ТГ
    const encodedText = encodeURIComponent(`Привет! Хочу купить заказ из корзины Per4ik Shop:\n${titlesList}\nОбщая стоимость: ${totalBYN} BYN`);
    const modalBtn = document.querySelector('.confirm-payment-btn');
    modalBtn.href = `https://t.me/vobmy?text=${encodedText}`;
}

// Инициализация при старте
window.onload = () => { renderProducts('region'); };