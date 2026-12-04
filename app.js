import { products } from './data.js';
import { renderCategories, renderProducts } from './ui.js';

const controls = document.querySelector('#catalog-controls');
const search = document.querySelector('#search');
const category = document.querySelector('#category');
const sort = document.querySelector('#sort');
const productList = document.querySelector('#product-list');
const resultCount = document.querySelector('#result-count');

function updateCatalog() {
  const query = search.value.trim().toLocaleLowerCase('ru-RU');
  const selectedCategory = category.value;
  const matchingProducts = products.filter(product =>
    product.name.toLocaleLowerCase('ru-RU').includes(query)
    && (!selectedCategory || product.category === selectedCategory)
  );

  if (sort.value === 'asc') {
    matchingProducts.sort((first, second) => first.price - second.price);
  } else if (sort.value === 'desc') {
    matchingProducts.sort((first, second) => second.price - first.price);
  }

  renderProducts(productList, resultCount, matchingProducts);
}

renderCategories(category, products);

search.addEventListener('input', updateCatalog);
category.addEventListener('change', updateCatalog);
sort.addEventListener('change', updateCatalog);
controls.addEventListener('submit', event => event.preventDefault());
controls.addEventListener('reset', () => {
  // Событие reset срабатывает до восстановления значений полей.
  requestAnimationFrame(updateCatalog);
});

updateCatalog();
