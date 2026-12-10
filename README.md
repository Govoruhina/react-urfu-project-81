[![Node CI](https://github.com/Govoruhina/react-urfu-project-81/actions/workflows/ci.yml/badge.svg)](https://github.com/Govoruhina/react-urfu-project-81/actions/workflows/ci.yml)
# Генератор форм на Typescript

[![hexlet-check](https://github.com/Govoruhina/react-urfu-project-81/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/Govoruhina/react-urfu-project-81/actions)

Библиотека, с помощью которой удобно создавать формы в шаблонах сайтов. Она заметно сокращает код описания формы за счет автоматической обработки ошибок и различных контролов.

Учебный проект Хекслета: https://ru.hexlet.io/
Как это должно работать: https://files.hexlet.app/a/100lcl

## Стек

- TypeScript
- Node.js
- Vitest
- Oxlint
- Oxfmt
- GitHub Actions

## Установка

```bash
git clone https://github.com/Govoruhina/react-urfu-project-81.git
cd react-urfu-project-81
nvm use
make install
make build
```

## Использование

```javascript
import HexletCode from './dist/index.js';

const template = { name: 'rob', job: 'hexlet' };

const form = HexletCode.formFor(template, { url: '/users' }, (f) => {
  f.input('name');
  f.input('job', { as: 'textarea' });
  f.submit('Save');
});

console.log(form);
```

Результат:

```html
<form method="post" action="/users">
  <label for="name">Name</label>
  <input name="name" type="text" value="rob">
  <label for="job">Job</label>
  <textarea cols="20" rows="40" name="job">hexlet</textarea>
  <input type="submit" value="Save">
</form>
```

## Тестирование

```bash
make test
make test-coverage
```