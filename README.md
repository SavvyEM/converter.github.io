# Currency converter

**JavaScript · Fetch API · HTML · CSS**

Две формы для пересчёта между рублями и иностранными валютами. Страница получает курсы в JSON при загрузке.

[converter.js](converter.js) загружает данные [CBR XML Daily](https://www.cbr-xml-daily.ru/daily_json.js) и выполняет расчёты. [script.js](script.js) связывает поля ввода с выбором валюты.

> Учебный проект. Формулы используют `Value` без поправки на `Nominal`, поэтому результат для котировок за несколько единиц может быть неверным.

## Запуск

Откройте `index.html` при подключении к интернету. Дождитесь загрузки курсов и введите сумму в одну из форм.

---

[← SavvyEM](https://github.com/SavvyEM)
