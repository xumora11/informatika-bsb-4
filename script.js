// 1-topshiriq: mahsulotlar obyektlardan tashkil topgan massivda saqlanadi.
const products = [
  { id: 1, name: "Sendvich", price: 6000, description: "Mazali va to‘yimli" },
  { id: 2, name: "Choy", price: 7000, description: "Issiq qora choy" },
  { id: 3, name: "Chizkeyk", price: 9000, description: "Shirin desert" },
  { id: 4, name: "Salat", price: 7000, description: "Yangi sabzavotli salat" },
  { id: 5, name: "Sharbat", price: 8000, description: "Mevali ichimlik" },
];

// O‘zgaradigan miqdorlar let bilan e’lon qilinadi.
let quantities = products.map(() => 0);
const DISCOUNT_LIMIT = 50000;
const DISCOUNT_RATE = 0.1;

// DOM elementlarini olish.
const productList = document.querySelector("#product-list");
const subtotalElement = document.querySelector("#subtotal");
const discountElement = document.querySelector("#discount");
const totalElement = document.querySelector("#total");
const discountHint = document.querySelector("#discount-hint");
const orderForm = document.querySelector("#order-form");
const errorMessage = document.querySelector("#error-message");
const successMessage = document.querySelector("#success-message");

// Callback funksiya: summani chiroyli formatlaydi.
const formatMoney = (amount) => `${amount.toLocaleString("uz-UZ")} so‘m`;

// Mahsulotlarni sahifaga chiqarish.
function renderProducts() {
  productList.innerHTML = "";

  products.forEach((product, index) => {
    const row = document.createElement("article");
    row.className = "product-row";
    row.innerHTML = `
      <div>
        <div class="product-name">${product.name}</div>
        <div class="product-description">${product.description}</div>
        <div class="product-price">${formatMoney(product.price)}</div>
      </div>
      <div class="quantity">
        <button type="button" class="minus-btn" data-index="${index}" aria-label="${product.name} sonini kamaytirish">−</button>
        <output>${quantities[index]}</output>
        <button type="button" class="plus-btn" data-index="${index}" aria-label="${product.name} sonini oshirish">+</button>
      </div>
      <div class="row-sum">${formatMoney(product.price * quantities[index])}</div>
    `;
    productList.appendChild(row);
  });

  // 2-topshiriq: tugmalarga click hodisasini ulash.
  document.querySelectorAll(".plus-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.index);
      quantities[index]++;
      renderProducts();
      updateTotal();
    });
  });

  document.querySelectorAll(".minus-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.index);
      if (quantities[index] > 0) {
        quantities[index]--;
        renderProducts();
        updateTotal();
      }
    });
  });
}

// 3-topshiriq: reduce() bilan jami summani hisoblash.
function calculateSubtotal() {
  return products.reduce((sum, product, index) => {
    return sum + product.price * quantities[index];
  }, 0);
}

// Chegirma va yakuniy summani hisoblash.
function calculateDiscount(subtotal) {
  return subtotal > DISCOUNT_LIMIT ? subtotal * DISCOUNT_RATE : 0;
}

function updateTotal() {
  const subtotal = calculateSubtotal();
  const discount = calculateDiscount(subtotal);
  const total = subtotal - discount;

  subtotalElement.textContent = formatMoney(subtotal);
  discountElement.textContent = formatMoney(discount);
  totalElement.textContent = formatMoney(total);
  discountHint.textContent =
    discount > 0
      ? "Tabriklaymiz! Sizga 10% chegirma berildi."
      : "50 000 so‘mdan oshgan buyurtmaga 10% chegirma.";
}

// 4-topshiriq: forma tekshiruvi.
orderForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const customerName = document.querySelector("#customer-name").value.trim();
  const customerPhone = document.querySelector("#customer-phone").value.trim();
  const phoneDigits = customerPhone.replace(/\D/g, "");
  const subtotal = calculateSubtotal();

  errorMessage.textContent = "";
  successMessage.hidden = true;

  if (!customerName || !customerPhone) {
    errorMessage.textContent =
      "Iltimos, ism-familiya va telefon raqamni kiriting.";
    return;
  }

  if (phoneDigits.length < 9) {
    errorMessage.textContent =
      "Telefon raqam kamida 9 ta raqamdan iborat bo‘lishi kerak.";
    return;
  }

  if (subtotal === 0) {
    errorMessage.textContent =
      "Buyurtma berish uchun kamida bitta mahsulot tanlang.";
    return;
  }

  const discount = calculateDiscount(subtotal);
  const total = subtotal - discount;
  const orderDate = new Date();
  const dateText = orderDate.toLocaleDateString("uz-UZ");
  const timeText = orderDate.toLocaleTimeString("uz-UZ");

  successMessage.innerHTML = `
    <strong>Buyurtmangiz qabul qilindi!</strong><br>
    Buyurtmachi: ${customerName}<br>
    Telefon: ${customerPhone}<br>
    Jami: ${formatMoney(total)}<br>
    Sana: ${dateText}, vaqt: ${timeText}
  `;
  successMessage.hidden = false;

  // Buyurtma muvaffaqiyatli qabul qilingach, formani tozalash.
  orderForm.reset();
  quantities = products.map(() => 0);
  renderProducts();
  updateTotal();
});

// setInterval yordamida joriy vaqtni har soniyada yangilash.
function updateClock() {
  const now = new Date();
  document.querySelector("#clock").textContent =
    now.toLocaleTimeString("uz-UZ");
}
updateClock();
setInterval(updateClock, 1000);

// Dastlabki ko‘rinish.
renderProducts();
updateTotal();
