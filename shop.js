
const products = [
 {id:1, name:'iPhone 14', price:35000},
 {id:2, name:'Samsung Galaxy S23', price:28000},
 {id:3, name:'Xiaomi Redmi Note 12', price:12000}
];

let cart = JSON.parse(localStorage.getItem('cart') || '{}');

function renderProducts(){
    const list=document.getElementById('productList');
    list.innerHTML=products.map(p=>`
    <div class="product">
        <h3>${p.name}</h3>
        <p>${p.price} ₴</p>
        <button onclick="addToCartModal(${p.id})">Додати в корзину</button>
    </div>`).join('');
}

function updateCartCount(){
    document.getElementById('cartCount').textContent = Object.keys(cart).length;
}

function openModal(html){
    const m=document.getElementById('modal');
    document.getElementById('modalContent').innerHTML=html;
    m.style.display='flex';
}
function closeModal(){ document.getElementById('modal').style.display='none'; }

function addToCartModal(id){
    openModal(`
        <h3>Вкажіть кількість:</h3>
        <input type='number' id='qty' min='1' value='1'>
        <br><br>
        <button onclick="confirmAdd(${id})">Додати</button>
        <button onclick="closeModal()">Скасувати</button>
    `);
}

function confirmAdd(id){
    const qty=parseInt(document.getElementById('qty').value);
    cart[id] = qty;
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    openModal(`
        <p>Товар додано!</p>
        <button onclick="location.href='cart.html'">Перейти у корзину</button>
        <button onclick="closeModal()">Повернутись</button>
    `);
}

function openCart(){
    if(Object.keys(cart).length===0){
        openModal(`<p>Корзина пуста</p><button onclick='closeModal()'>OK</button>`);
    } else location.href='cart.html';
}

renderProducts();
updateCartCount();
