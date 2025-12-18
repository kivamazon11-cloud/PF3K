let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
const cartSum = document.getElementById("cart-sum");
const orderMessage = document.getElementById("orderMessage");

document.querySelectorAll(".add-btn").forEach(btn => {
    btn.addEventListener("click", ()=>{
        const item = btn.parentElement;
        const name = item.dataset.name;
        const price = Number(item.dataset.price);
        addToCart(name, price);

        const bubble = document.createElement("span");
        bubble.className = "added-bubble";
        bubble.textContent = "+1";
        item.appendChild(bubble);
        setTimeout(()=>bubble.remove(),500);
    });
});

function addToCart(name, price){
    const item = cart.find(i=>i.name===name);
    item? item.quantity++ : cart.push({name, price, quantity:1});
    saveCart();
}

function changeQty(name, delta){
    const item = cart.find(i=>i.name===name);
    item.quantity += delta;
    if(item.quantity<=0) cart = cart.filter(i=>i.name!==name);
    saveCart();
}

function clearCart(){
    cart = [];
    saveCart();
}

function saveCart(){
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCart();
}

function updateCart(){
    cartItems.innerHTML="";
    let total=0;
    let count=0;
    cart.forEach(item=>{
        total+=item.price*item.quantity;
        count+=item.quantity;
        const div=document.createElement("div");
        div.className="cart-item";
        div.innerHTML=`
            <strong>${item.name}</strong>
            <div>
                <button onclick="changeQty('${item.name}',-1)">➖</button>
                ${item.quantity}
                <button onclick="changeQty('${item.name}',1)">➕</button>
            </div>
            <span>${item.price*item.quantity}€</span>
        `;
        cartItems.appendChild(div);
    });
    cartTotal.textContent=`Total : ${total}€`;
    cartCount.textContent = count;
    cartSum.textContent = total + "€";
}

// Formspree - vérification avant soumission
const orderForm = document.getElementById("orderForm");
orderForm.addEventListener("submit", function(e){
    if(!cart.length){ alert("Panier vide !"); e.preventDefault(); return; }
    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const address = document.getElementById("address").value.trim();
    if(!name || !email || !address){
        alert("Merci de remplir tous les champs pour passer la commande !");
        e.preventDefault();
        return;
    }
    let message="Commande :\n";
    cart.forEach(item=>{
        message+=`${item.name} x${item.quantity} = ${item.price*item.quantity}€\n`;
    });
    message+=`Total : ${cart.reduce((sum,i)=>sum+i.price*i.quantity,0)}€\nAdresse : ${address}`;
    orderMessage.value = message;
    clearCart();
});

/* Navigation */
const menu = document.getElementById("menu");
const panier = document.getElementById("panier");
const contact = document.getElementById("contact");
const hero = document.getElementById("hero");
const backBtn = document.getElementById("backBtn");

function hideAll(){ menu.style.display="none"; panier.style.display="none"; contact.style.display="none"; hero.style.display="none";}
function showMenu(){ hideAll(); menu.style.display="block"; hero.style.display="flex"; backBtn.style.display="none";}
function showPanier(){ hideAll(); panier.style.display="block"; backBtn.style.display="inline-block";}
function showContact(){ hideAll(); contact.style.display="block"; backBtn.style.display="inline-block";}

showMenu();
updateCart();
