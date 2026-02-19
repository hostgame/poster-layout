# Poster Layout

Движок шаблонов для Poster Generator Bot. 

## Создание шаблона

Шаблоны хранятся в папке:

```
templates/<имя-шаблона>
```

Для вызова движка нужно передать config в generatePoster где среди значений будет путь до папки с шаблонами:

```
await generatePoster({
	template: "./templates",
});
```

### Формат `template.html`

1. **Поля с атрибутами `data-default`, `data-options`, `data-upload`**

Элементы с атрибутом `data-default` автоматически превращаются в поля формы:

```html
<h1 data-default="Заголовок" data-options="Привет|Здравствуйте|Добрый день">
  {{title}}
</h1>

<img data-default="default.png" data-upload="true" src="{{logo}}" />
```

| Атрибут        | Описание                                              |
| -------------- | ----------------------------------------------------- |
| `data-default` | Значение по умолчанию.                                |
| `data-options` | Список вариантов для выбора, разделённых `|`          |
| `data-upload`  | `true` — поле для загрузки изображения пользователем. |

#### Типы полей

| Тип            | Описание                                     |
| -------------- | -------------------------------------------- |
| `text`         | Текстовое поле с default значением.          |
| `select`       | Поле выбора из нескольких опций.             |
| `image`        | Поле загрузки изображения пользователем.     |
| `select-image` | Поле выбора изображения из заданного списка. |

2. **Поля из HTML-комментариев**

```html
<p>{{description}} <!-- default:Введите описание здесь --></p>
```

* Ключ поля берётся из `{{...}}`.
* Значение по умолчанию берётся из комментария `<!-- default: ... -->`.
* Игнорируются ключи, оканчивающиеся на `.color`.

---

### Пример полного шаблона

```html
<!DOCTYPE html>
<html>
<head>
  <title>Пример шаблона</title>
</head>
<body>
  <h1 data-default="Добро пожаловать" data-options="Привет|Здравствуйте|Добрый день">
    {{title}}
  </h1>

  <p>{{subtitle}} <!-- default:Подзаголовок по умолчанию --></p>

  <img data-default="logo.png" data-upload="true" src="{{logo}}" />

  <div data-default="icon1.png" data-options="icon1.png|icon2.png|icon3.png">
    {{icon}}
  </div>
</body>
</html>
```

---

### Проверка схемы

```js
const { extractSchema } = require('./extractSchema');

const schema = extractSchema('имя-шаблона');
console.log(schema);
```

Пример результата:

```json
{
  "title": "Пример шаблона",
  "fields": [
    {
      "type": "select",
      "key": "title",
      "options": ["Привет", "Здравствуйте", "Добрый день"],
      "default": "Добро пожаловать"
    },
    {
      "type": "text",
      "key": "subtitle",
      "default": "Подзаголовок по умолчанию"
    },
    {
      "type": "image",
      "key": "logo",
      "default": "logo.png"
    },
    {
      "type": "select-image",
      "key": "icon",
      "options": ["icon1.png", "icon2.png", "icon3.png"],
      "default": "icon1.png"
    }
  ]
}
```