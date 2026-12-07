// Находим все поля ввода
const inputs = {
    primo: document.querySelector('#primo'),
    fate: document.querySelector('#fate'),
    starglitter: document.querySelector('#starglitter'),
    stardust: document.querySelector('#stardust'),
    mora: document.querySelector('#mora'),
};

// Функция вешает oninput на одно поле
const converter = (type) => {
    inputs[type].oninput = async () => {
        try {
            // Берём курсы из JSON
            const response = await fetch('../converter.json');
            if (!response.ok) {
                throw new Error('Network error');
            }
            const data = await response.json();

            const value = inputs[type].value;

            // Если поле очистили, чистим все остальные
            if (value === '') {
                for (const key in inputs) {
                    inputs[key].value = '';
                }
                return;
            }

            // Сначала переводим в базовую валюту (Камни Истока)
            const base = value * data[type];

            // Потом из базовой считаем остальные поля
            for (const key in inputs) {
                if (key !== type) {
                    inputs[key].value = (base / data[key]).toFixed(2);
                }
            }
        } catch (error) {
            console.error('Ошибка в коде', error);
        }
    };
};

// Включаем для каждого поля
for (const key in inputs) {
    converter(key);
}
