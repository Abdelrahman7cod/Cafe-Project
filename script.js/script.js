
let cart = {
  tea: 0,
  coffee: 0,
  Espresso: 0,
  Americano: 0,
  Latte: 0,
  Cappuccino: 0
};

function increaseItem(item) {
  cart[item]++;
  updateCartDisplay();
}

function decreaseItem(item) {
  if (cart[item] > 0) {
    cart[item]--;
    updateCartDisplay();
  }
}

function updateCartDisplay() {
  document.getElementById('tea-count').textContent = cart.tea;
  document.getElementById('coffee-count').textContent = cart.coffee;
  document.getElementById('Espresso-count').textContent = cart.Espresso;
  document.getElementById('Americano-count').textContent = cart.Americano;
  document.getElementById('Latte-count').textContent = cart.Latte;
  document.getElementById('Cappuccino-count').textContent = cart.Cappuccino;

  const cartList = document.getElementById("cart-list");
  cartList.innerHTML = "";

  for (const item in cart) {
    if (cart[item] > 0) {
      const listItem = document.createElement("li");
      listItem.textContent = `${item}: ${cart[item]}`;
      cartList.appendChild(listItem);
    }
  }

  const total = cart.tea + cart.coffee + cart.Espresso + cart.Americano + cart.Latte + cart.Cappuccino;
  const totalDiv = document.createElement("div");
 totalDiv.textContent = `Total items: ${total}`;
  cartList.appendChild(totalDiv);
}

function clearCart() {
  for (const item in cart) {
    cart[item] = 0;
  }
  updateCartDisplay();
}
updateCartDisplay();