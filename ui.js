const priceFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
});

export function renderCategories(select, products) {
  const categories = [...new Set(products.map(product => product.category))];
  categories.sort((first, second) => first.localeCompare(second, 'ru'));
  select.append(...categories.map(category => new Option(category, category)));
}

function createProductCard(product) {
  const card = document.createElement('li');
  card.className = 'product-card';

  const category = document.createElement('p');
  category.className = 'product-category';
  category.textContent = product.category;

  const name = document.createElement('h3');
  name.textContent = product.name;

  const price = document.createElement('p');
  price.className = 'product-price';
  price.textContent = priceFormatter.format(product.price);

  card.append(category, name, price);
  return card;
}

export function renderProducts(list, status, products) {
  list.replaceChildren(...products.map(createProductCard));
  list.hidden = products.length === 0;
  status.textContent = list.hidden ? 'Товары не найдены' : `Найдено: ${products.length}`;
  status.classList.toggle('empty-state', list.hidden);
}
