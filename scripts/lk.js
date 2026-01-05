// Функция для переключения вкладок
function switchTab(tabId) {
    console.log('Переключаем на:', tabId);
    
    // 1. Скрываем ВСЕ вкладки в центральной части
    const allTabs = document.querySelectorAll('.main-content .content-tab');
    allTabs.forEach(tab => {
        tab.classList.remove('active');
    });
    
    // 2. Показываем нужную вкладку
    const activeTab = document.getElementById(tabId);
    if (activeTab) {
        activeTab.classList.add('active');
    }
    
    // 3. Обновляем активные кнопки в меню
    const allButtons = document.querySelectorAll('.user-links li.orange-btn');
    allButtons.forEach(btn => {
        btn.classList.remove('active');
    });
    
    // 4. Активируем нажатую кнопку
    const activeButton = document.querySelector(`[data-tab="${tabId}"]`);
    if (activeButton) {
        activeButton.classList.add('active');
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    console.log('Страница загружена');
    
    // Находим все кликабельные кнопки (orange-btn с data-tab)
    const menuButtons = document.querySelectorAll('.user-links li.orange-btn[data-tab]');
    
    // Добавляем обработчики клика
    menuButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            switchTab(tabId);
        });
    });
    
    // По умолчанию показываем "Покупки"
    switchTab('purchases');
    
    // Для отладки
    console.log('Найдено кликабельных кнопок:', menuButtons.length);
});

