let cart = [];

function formatMoney(number) {
  return number.toLocaleString("vi-VN") + " đ";
}
function addToCart(id, name, price) {
  const item = cart.find(function (p) { return p.id === id; });
  if (item) {item.quantity++;
  } else {
    cart.push({ id: id, name: name, price: price, quantity: 1 });
  }
  renderCart();
  }

function renderCart() {
  let html = "";let total = 0;
  let count = 0;
  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    const money = item.price * item.quantity;
    total += money;
    count += item.quantity;
    html += `
      <tr>
      <td>${item.name}</td>
        <td>${formatMoney(item.price)}</td>
        <td>
          <button type="button" class="btn btn-light btn-sm" onclick="changeQuantity(${i}, -1)">−</button>
          ${item.quantity}
          <button type="button" class="btn btn-light btn-sm" onclick="changeQuantity(${i}, 1)">+</button>
        </td>
        <td>${formatMoney(money)}</td>
        <td><button type="button" class="btn btn-sm text-danger" onclick="removeItem(${i})">Xóa</button></td>
      </tr>`;
      }

  document.getElementById("cart-items").innerHTML = html;
  document.getElementById("cart-total").textContent = formatMoney(total);
  document.getElementById("cart-count").textContent = count;
}
document.querySelectorAll(".mon .btn-them").forEach(function (button) {
  button.addEventListener("click", function () {
    const mon = button.closest(".mon");
    addToCart(mon.dataset.id, mon.dataset.name, Number(mon.dataset.price));
  });
});
function changeQuantity(i, step) {
  cart[i].quantity += step;
  if (cart[i].quantity < 1) {
    cart[i].quantity = 1;
  }
  renderCart();
}
function removeItem(i) {
  cart.splice(i, 1);
  renderCart();
}
document.getElementById("clear-cart").addEventListener("click", function () {
  cart = [];
  renderCart();
});
function isPhone(phone) {
  if (phone.length !== 10) return false;
  for (let i = 0; i < phone.length; i++) {
    if (phone[i] < "0" || phone[i] > "9") return false;
  }
  return true;
}
const form = document.getElementById("order-form");
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("fullname").value.trim();
  const emailInput = document.getElementById("email");
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("order-msg");
  message.className = "mt-3 text-danger";
  if (cart.length === 0) {
    message.textContent = "Giỏ hàng đang trống.";
  } else if (name === "") {message.textContent = "Vui lòng nhập họ và tên.";
  }
  else if (emailInput.value.trim() === "" || !emailInput.checkValidity()) {
    message.textContent = "Email không hợp lệ.";
  }
  else if (!isPhone(phone)) {
    message.textContent = "Số điện thoại phải gồm 10 chữ số.";
  }
  else {
    message.className = "mt-3 text-success";
    message.textContent = "Đặt hàng thành công!";
    form.reset();
  }
  });

renderCart();