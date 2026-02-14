const products = [
  {id:1,name:'Red Apples',price:3.99,image:'assets/images/apple.svg',desc:'Crisp and sweet apples.'},
  {id:2,name:'Bananas',price:1.29,image:'assets/images/banana.svg',desc:'Ripe and creamy bananas.'},
  {id:3,name:'Strawberries',price:4.5,image:'assets/images/strawberry.svg',desc:'Fresh local strawberries.'},
  {id:4,name:'Blueberries',price:5.0,image:'assets/images/blueberries.svg',desc:'Plump antioxidant-rich berries.'},
  {id:5,name:'Oranges',price:2.99,image:'assets/images/orange.svg',desc:'Juicy and zesty oranges.'},
  {id:6,name:'Kiwis',price:3.5,image:'assets/images/kiwi.svg',desc:'Tangy green kiwis.'}
];

let cart = {};

function formatPrice(n){return n.toFixed(2)}

function renderProducts(filter=''){
  const container = document.getElementById('products');
  container.innerHTML='';
  const q = filter.trim().toLowerCase();
  products.filter(p=>p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q))
    .forEach(p=>{
      const el = document.createElement('article');
      el.className='product';
      el.innerHTML = `
        <img src="${p.image}" alt="${p.name}">
        <div class="product-body">
          <h4>${p.name}</h4>
          <div class="muted">${p.desc}</div>
          <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center">
            <div class="price">$${formatPrice(p.price)}</div>
            <div class="actions">
              <button class="btn" onclick="addToCart(${p.id})">Add</button>
            </div>
          </div>
        </div>
      `;
      container.appendChild(el);
    });
}

function renderFeatured(){
  const container = document.getElementById('featured-grid');
  if(!container) return;
  container.innerHTML = '';
  products.slice(0,3).forEach(p=>{
    const el = document.createElement('article');
    el.className = 'product';
    el.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <div class="product-body">
        <h4>${p.name}</h4>
        <div class="muted">${p.desc}</div>
        <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center">
          <div class="price">$${formatPrice(p.price)}</div>
          <div class="actions">
            <button class="btn" onclick="addToCart(${p.id})">Add</button>
          </div>
        </div>
      </div>
    `;
    container.appendChild(el);
  });
}

function addToCart(id){
  const p = products.find(x=>x.id===id);
  if(!p) return;
  if(cart[id]) cart[id].qty++;
  else cart[id] = {product:p, qty:1};
  updateCartCount();
}

function updateCartCount(){
  const count = Object.values(cart).reduce((s,i)=>s+i.qty,0);
  document.getElementById('cart-count').textContent = count;
}

function openCart(){
  document.getElementById('cart-modal').setAttribute('aria-hidden','false');
  renderCartItems();
}
function closeCart(){
  document.getElementById('cart-modal').setAttribute('aria-hidden','true');
}

function renderCartItems(){
  const container = document.getElementById('cart-items');
  container.innerHTML = '';
  const items = Object.values(cart);
  if(items.length===0){
    container.innerHTML = '<div class="muted">Your cart is empty.</div>';
    document.getElementById('cart-total').textContent = formatPrice(0);
    return;
  }
  let total = 0;
  items.forEach(({product,qty})=>{
    total += product.price * qty;
    const div = document.createElement('div');
    div.className='cart-item';
    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <div class="meta">
        <strong>${product.name}</strong>
        <div class="muted">$${formatPrice(product.price)} each</div>
      </div>
      <div style="text-align:right">
        <div class="qty">
          <button onclick="changeQty(${product.id},-1)">-</button>
          <div style="padding:.2rem .5rem">${qty}</div>
          <button onclick="changeQty(${product.id},1)">+</button>
        </div>
        <div class="muted">$${formatPrice(product.price * qty)}</div>
        <div><button class="btn" onclick="removeItem(${product.id})">Remove</button></div>
      </div>
    `;
    container.appendChild(div);
  });
  document.getElementById('cart-total').textContent = formatPrice(total);
}

function changeQty(id,delta){
  if(!cart[id]) return;
  cart[id].qty += delta;
  if(cart[id].qty <= 0) delete cart[id];
  updateCartCount();
  renderCartItems();
}

function removeItem(id){
  delete cart[id];
  updateCartCount();
  renderCartItems();
}

function checkout(){
  if(Object.keys(cart).length===0){alert('Cart is empty');return}
  alert('Thanks for your purchase — this demo does not process payments.');
  cart = {}; updateCartCount(); renderCartItems(); closeCart();
}

document.addEventListener('DOMContentLoaded',()=>{
  renderProducts();
  renderFeatured();
  document.getElementById('cart-btn').addEventListener('click',openCart);
  document.getElementById('close-cart').addEventListener('click',closeCart);
  document.getElementById('checkout').addEventListener('click',checkout);
  document.getElementById('search').addEventListener('input',(e)=>renderProducts(e.target.value));
  document.getElementById('year').textContent = new Date().getFullYear();
  const nl = document.getElementById('newsletter-form');
  if(nl){
    nl.addEventListener('submit', e=>{
      e.preventDefault();
      const email = document.getElementById('nl-email').value.trim();
      if(!email){alert('Enter a valid email');return}
      alert('Thanks! Subscribed with ' + email + '.');
      nl.reset();
    });
  }
});
