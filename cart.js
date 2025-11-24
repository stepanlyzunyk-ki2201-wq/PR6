
const products = {
 1:{name:'iPhone 14',price:35000},
 2:{name:'Samsung Galaxy S23',price:28000},
 3:{name:'Xiaomi Redmi Note 12',price:12000}
};

let cart = JSON.parse(localStorage.getItem('cart') || '{}');

function renderCart(){
    const c=document.getElementById('cartItems');
    if(Object.keys(cart).length===0){
        c.innerHTML='<p>Корзина пуста</p>';
        return;
    }
    c.innerHTML = Object.entries(cart).map(([id,qty])=>{
        const p=products[id];
        return `
        <div class='product'>
            <h3>${p.name}</h3>
            <p>Ціна: ${p.price} ₴</p>
            <p>Кількість: ${qty}</p>
            <p>Разом: ${p.price*qty} ₴</p>
        </div>`;
    }).join('');
}

function pay(){ alert('Оплата успішна!'); }

renderCart();
