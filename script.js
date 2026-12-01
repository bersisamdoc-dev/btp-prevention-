const cart = [];
const countEl = document.querySelector('.cart-count');
const cartItemsEl = document.querySelector('.cart-items');
const cartEmptyEl = document.querySelector('.cart-empty');
const totalEl = document.querySelector('.cart-total strong');
const toast = document.querySelector('.toast');
let toastTimer;
const formatPrice = value => new Intl.NumberFormat('fr-FR').format(value) + ' DA';

function renderCart() {
  countEl.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  cartItemsEl.innerHTML = '';
  cart.forEach((item, index) => {
    const row = document.createElement('div');
    row.className = 'cart-line';
    row.innerHTML = `<div>${item.name}<small>${item.qty} × ${formatPrice(item.price)}</small></div><div>${formatPrice(item.price * item.qty)}<br><button type="button" data-remove="${index}">Retirer</button></div>`;
    cartItemsEl.append(row);
  });
  cartEmptyEl.style.display = cart.length ? 'none' : 'flex';
  totalEl.textContent = formatPrice(cart.reduce((sum, item) => sum + item.price * item.qty, 0));
}
function announce(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2300);
}
document.querySelectorAll('.quick-add').forEach(button => button.addEventListener('click', () => {
  const product = cart.find(item => item.name === button.dataset.name);
  if (product) product.qty += 1;
  else cart.push({ name: button.dataset.name, price: Number(button.dataset.price), qty: 1 });
  renderCart();
  announce(`${button.dataset.name} ajouté au panier`);
}));
document.querySelector('.cart-items').addEventListener('click', event => {
  const button = event.target.closest('[data-remove]');
  if (!button) return;
  cart.splice(Number(button.dataset.remove), 1);
  renderCart();
});
const openCart = () => { document.body.classList.add('cart-open'); document.querySelector('.cart-panel').setAttribute('aria-hidden', 'false'); };
const closeCart = () => { document.body.classList.remove('cart-open'); document.querySelector('.cart-panel').setAttribute('aria-hidden', 'true'); };
document.querySelector('.cart-button').addEventListener('click', openCart);
document.querySelector('.close-cart').addEventListener('click', closeCart);
document.querySelector('.cart-overlay').addEventListener('click', closeCart);
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeCart(); });
document.querySelector('.checkout-button').addEventListener('click', () => {
  if (!cart.length) { announce('Votre panier est encore vide.'); return; }
  announce('Merci ! La commande en ligne sera bientôt disponible.');
});

const filterButtons = document.querySelectorAll('.filter-button');
const cards = [...document.querySelectorAll('.product-card')];
let currentFilter = 'all';
const searchInput = document.querySelector('#search');
function applyFilters() {
  const term = searchInput.value.trim().toLocaleLowerCase('fr');
  let visible = 0;
  cards.forEach(card => {
    const matchesCategory = currentFilter === 'all' || card.dataset.category === currentFilter;
    const matchesTerm = card.dataset.name.toLocaleLowerCase('fr').includes(term);
    card.hidden = !(matchesCategory && matchesTerm);
    if (!card.hidden) visible++;
  });
  document.querySelector('.no-results').hidden = visible > 0;
}
filterButtons.forEach(button => button.addEventListener('click', () => {
  currentFilter = button.dataset.filter;
  filterButtons.forEach(item => item.classList.toggle('active', item === button));
  applyFilters();
}));
searchInput.addEventListener('input', applyFilters);
document.querySelector('.menu-toggle').addEventListener('click', event => {
  const expanded = event.currentTarget.getAttribute('aria-expanded') === 'true';
  event.currentTarget.setAttribute('aria-expanded', String(!expanded));
  document.body.classList.toggle('menu-open', !expanded);
});
document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', () => {
  document.body.classList.remove('menu-open');
  document.querySelector('.menu-toggle').setAttribute('aria-expanded', 'false');
}));
document.querySelector('#newsletter-form').addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('.newsletter-message').textContent = 'Merci, vous êtes bien inscrit·e à notre lettre fleurie !';
  event.currentTarget.reset();
});
