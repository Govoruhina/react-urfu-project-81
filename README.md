[![Node CI](https://github.com/Govoruhina/react-urfu-project-81/actions/workflows/ci.yml/badge.svg)](https://github.com/Govoruhina/react-urfu-project-81/actions/workflows/ci.yml)
# Генератор форм на Typescript

[![hexlet-check](https://github.com/Govoruhina/react-urfu-project-81/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/Govoruhina/react-urfu-project-81/actions)

Библиотека, с помощью которой удобно создавать формы в шаблонах сайтов. Она заметно сокращает код описания формы за счет автоматической обработки ошибок и различных контролов.

Учебный проект Хекслета: https://ru.hexlet.io/
Как это должно работать: https://files.hexlet.app/a/100lcl

## Стек

- JavaScript

## Установка

<!-- Опишите установку: клонирование, зависимости, переменные окружения -->

```bash
git clone https://github.com/Govoruhina/react-urfu-project-81.git
cd react-urfu-project-81
```

## Использование

<!-- Добавьте примеры запуска и запись asciinema — именно это смотрит работодатель -->

---

<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.

## Usage

Build the project:

```bash
npm install
npm run build
```

Generate an HTML form:

```javascript
import HexletCode from './dist/index.js';

const template = {
  name: 'rob',
  job: 'hexlet',
  gender: 'm',
};

const form = HexletCode.formFor(
  template,
  { url: '/users' },
  (f) => {
    f.input('name');
    f.input('job', { as: 'textarea' });
  },
);

console.log(form);
```

Result:

```html
<form action="/users" method="post">
  <input name="name" type="text" value="rob">
  <textarea cols="20" rows="40" name="job">hexlet</textarea>
</form>
```
