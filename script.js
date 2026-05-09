const productButtons = document.querySelectorAll("[data-drink]");
const receiptItems = document.querySelector("#receiptItems");
const receiptTotal = document.querySelector("#receiptTotal");
const confirmButton = document.querySelector("#confirmOrder");
const clearButton = document.querySelector("#clearReceipt");
const orderMessage = document.querySelector("#orderMessage");

let cart = [];

function formatPeso(amount) {
  return `PHP ${amount}`;
}

function addToCart(name, price) {
  const existingItem = cart.find((item) => item.name === name);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ name, price, quantity: 1 });
  }

  updateReceipt();
  orderMessage.textContent = "Review your receipt, then confirm your order.";
  orderMessage.classList.remove("confirmed");
}

function changeQuantity(name, change) {
  const item = cart.find((cartItem) => cartItem.name === name);

  if (!item) {
    return;
  }

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter((cartItem) => cartItem.name !== name);
  }

  updateReceipt();
}

function updateReceipt() {
  receiptItems.innerHTML = "";

  if (cart.length === 0) {
    receiptItems.innerHTML = '<p class="empty-receipt">No items yet. Add drinks from the shop.</p>';
  }

  cart.forEach((item) => {
    const itemTotal = item.price * item.quantity;
    const row = document.createElement("div");
    row.className = "receipt-item";
    row.innerHTML = `
      <div>
        <strong>${item.name}</strong>
        <span>${formatPeso(item.price)} each</span>
      </div>
      <div class="quantity-controls">
        <button type="button" data-change="-1" data-name="${item.name}">-</button>
        <span>${item.quantity}</span>
        <button type="button" data-change="1" data-name="${item.name}">+</button>
      </div>
      <strong>${formatPeso(itemTotal)}</strong>
    `;
    receiptItems.appendChild(row);
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  receiptTotal.textContent = formatPeso(total);
}

productButtons.forEach((button) => {
  button.addEventListener("click", () => {
    addToCart(button.dataset.drink, Number(button.dataset.price));
    document.querySelector("#receipt").scrollIntoView({ behavior: "smooth" });
  });
});

receiptItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-change]");

  if (!button) {
    return;
  }

  changeQuantity(button.dataset.name, Number(button.dataset.change));
});

clearButton.addEventListener("click", () => {
  cart = [];
  updateReceipt();
  orderMessage.textContent = "Review your receipt, then confirm your order.";
  orderMessage.classList.remove("confirmed");
});

confirmButton.addEventListener("click", () => {
  if (cart.length === 0) {
    orderMessage.textContent = "Please add at least one drink before confirming.";
    orderMessage.classList.remove("confirmed");
    return;
  }

  orderMessage.textContent = "Thank you for purchasing! Your order has been confirmed.";
  orderMessage.classList.add("confirmed");
});

updateReceipt();
