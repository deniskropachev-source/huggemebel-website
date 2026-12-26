# Модель данных каталога HuggeMebel v1

## Назначение
Единая модель для каталога, карточки товара, корзины, личного кабинета, 3D-конфигуратора и будущего серверного API.

## Product

| Поле | Тип | Правило |
|---|---|---|
| id | string | Стабильный уникальный ID |
| sku | string | Уникальный артикул |
| category / categorySlug | string | Название и ключ категории |
| title, subtitle, description | string | Контент карточки |
| image, gallery[] | URL[] | Утверждённые изображения с правами использования |
| features[] | string[] | Только подтверждённые особенности |
| price.mode | enum | fixed / calculated / on_request |
| price.amount | number/null | Только подтверждённая сумма |
| price.currency | string | RUB |
| price.verified | boolean | true только после утверждения цены |
| budgetPackages[] | object[] | economy / standard / comfort |
| dimensions | object | Единицы, min/max/step по каждому размеру |
| fabrics[] | object[] | ID ткани, коллекция, цвет, доплата, доступность |
| configurator | object | enabled, productMapping, modelVersion |
| status | enum | draft / active / archived |

## Категории v1
- sofa-straight — прямые диваны
- sofa-corner — угловые диваны
- armchair — кресла
- pouf — пуфы
- modular — модульные диваны
- banquette — банкетки

## Правила цены
1. fixed: amount обязателен, подтверждён и перепроверяется сервером.
2. calculated: стоимость вычисляется сервером по утверждённой формуле.
3. on_request: amount=null; интерфейс показывает «Стоимость по запросу».
4. Frontend не использует выдуманные коэффициенты для расчёта.
5. Сервер повторно проверяет цену и комплектацию перед созданием заказа.

## Правила размеров
- Единица измерения — миллиметры.
- min/max/step задаются только из конструкторских ограничений конкретной модели.
- null означает, что онлайн-проверка размера не разрешена; пользователь отправляет запрос на индивидуальный расчёт.
- Для клиентского 3D-конфигуратора отдельно применяются утверждённые правила: фиксированная высота и ширина/глубина с шагом 100 мм в пределах диапазона модели.

## Комплектации
«Эконом», «Стандарт», «Комфорт» присутствуют в модели данных, но статус composition_pending сохраняется до утверждения производством материалов, наполнителя, каркаса, фурнитуры, доплат и ограничений.

## Текущая реализация
В product-data.js добавлены шесть категорийных позиций, явные статусы цены on_request, незаполненные диапазоны размеров и статусы комплектаций. Данные остаются каркасом каталога, а не утверждённым ассортиментом. Не публиковать их как реальные коммерческие предложения до наполнения.

## Пример
```json
{
  "id": "sofa-straight",
  "sku": "HM-SF-001",
  "price": {
    "mode": "on_request",
    "amount": null,
    "currency": "RUB",
    "verified": false
  },
  "budgetPackages": [
    {"id": "economy", "name": "Эконом", "status": "composition_pending"},
    {"id": "standard", "name": "Стандарт", "status": "composition_pending"},
    {"id": "comfort", "name": "Комфорт", "status": "composition_pending"}
  ],
  "dimensions": {
    "unit": "mm",
    "width": {"min": null, "max": null, "step": null},
    "depth": {"min": null, "max": null, "step": null},
    "height": {"min": null, "max": null, "step": null}
  }
}
```
