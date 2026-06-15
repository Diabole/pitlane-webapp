// Ждем, пока вся страница загрузится, прежде чем запускать код
document.addEventListener('DOMContentLoaded', function() {

    // ==========================================
    // 1. ПЕРЕКЛЮЧЕНИЕ ТЕМЫ (Светлая / Темная)
    // ==========================================
    const themeBtn = document.getElementById('themeToggle');
    
    if (themeBtn) {
        // Проверяем, есть ли сохраненная тема в браузере
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        themeBtn.textContent = savedTheme === 'light' ? '🌙' : '☀️';

        // При клике меняем тему на противоположную
        themeBtn.addEventListener('click', function() {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme); // Сохраняем выбор
            themeBtn.textContent = newTheme === 'light' ? '🌙' : '☀️';
        });
    }

    // ==========================================
    // 2. МОБИЛЬНОЕ МЕНЮ (Бургер)
    // ==========================================
    const burgerBtn = document.getElementById('burgerBtn');
    const mainNav = document.getElementById('mainNav');

    if (burgerBtn && mainNav) {
        burgerBtn.addEventListener('click', function() {
            mainNav.classList.toggle('active'); // Добавляем или убираем класс active
        });
    }

    // ==========================================
    // 3. АВТОРИЗАЦИЯ (Только для login.html)
    // ==========================================
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Запрещаем стандартную перезагрузку страницы
            
            const loginInput = document.getElementById('username').value;
            const passInput = document.getElementById('password').value;
            const errorMsg = document.getElementById('errorMsg');

            // Простая проверка логина и пароля
            if (loginInput === 'admin' && passInput === '1234') {
                sessionStorage.setItem('isAdmin', 'true'); // Запоминаем, что пользователь вошел
                window.location.href = 'admin.html';       // Перенаправляем в админку
            } else {
                errorMsg.style.display = 'block'; // Показываем ошибку
            }
        });
    }

    // ==========================================
    // 4. ЗАЩИТА АДМИН-ПАНЕЛИ (Только для admin.html)
    // ==========================================
    // Если мы на странице admin.html, проверяем, вошел ли пользователь
    if (window.location.pathname.includes('admin.html')) {
        if (sessionStorage.getItem('isAdmin') !== 'true') {
            alert('Доступ запрещен! Сначала войдите в систему.');
            window.location.href = 'login.html'; // Выкидываем на страницу входа
        }
    }

    // ==========================================
    // 5. ВЫХОД ИЗ СИСТЕМЫ
    // ==========================================
    function logout() {
        sessionStorage.removeItem('isAdmin'); // Удаляем запись о входе
        window.location.href = 'index.html';  // Возвращаем на главную
    }
    // Делаем функцию доступной для кнопки в HTML
    window.logout = logout;


    // ==========================================
    // 6. ПРОСТАЯ РАБОТА С ТАБЛИЦАМИ В АДМИНКЕ
    // ==========================================
    
    // Функция добавления клиента в таблицу
    window.addClient = function() {
        const name = document.getElementById('newClientName').value;
        const phone = document.getElementById('newClientPhone').value;
        const car = document.getElementById('newClientCar').value;
        const plate = document.getElementById('newClientPlate').value;

        if (name && phone && car && plate) {
            const table = document.getElementById('clientsTableBody');
            const newRow = `
                <tr>
                    <td>${name}</td>
                    <td>${phone}</td>
                    <td>${car}</td>
                    <td>${plate}</td>
                    <td><button class="btn btn--danger" onclick="deleteRow(this)">Удалить</button></td>
                </tr>
            `;
            table.insertAdjacentHTML('beforeend', newRow); // Добавляем строку в конец таблицы
            
            // Очищаем поля формы
            document.getElementById('clientForm').reset();
            alert('Клиент успешно добавлен!');
        } else {
            alert('Заполните все поля!');
        }
    };

    // Функция добавления заказа в таблицу
    window.addOrder = function() {
        const car = document.getElementById('newOrderCar').value;
        const problem = document.getElementById('newOrderProblem').value;
        const status = document.getElementById('newOrderStatus').value;
        const mechanic = document.getElementById('newOrderMechanic').value;

        if (car && problem && mechanic) {
            const table = document.getElementById('ordersTableBody');
            const newRow = `
                <tr>
                    <td>${car}</td>
                    <td>${problem}</td>
                    <td>${status}</td>
                    <td>${mechanic}</td>
                    <td><button class="btn btn--danger" onclick="deleteRow(this)">Удалить</button></td>
                </tr>
            `;
            table.insertAdjacentHTML('beforeend', newRow);
            document.getElementById('orderForm').reset();
            alert('Заявка успешно создана!');
        } else {
            alert('Заполните все обязательные поля!');
        }
    };

    // Универсальная функция удаления строки из таблицы
    window.deleteRow = function(button) {
        if (confirm('Вы уверены, что хотите удалить эту запись?')) {
            // button.parentElement - это ячейка (td), parentElement.parentElement - это строка (tr)
            const row = button.parentElement.parentElement;
            row.remove(); // Удаляем строку из HTML
        }
    };

});