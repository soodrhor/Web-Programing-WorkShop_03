// W02: ทดลอง console.log และตัวแปร
// W03: สร้าง products (Array of Objects) ตาม README
// W04: calculateTotal(), checkStock(), for...of
// W05-W06: renderProducts() ด้วย DOM และ textContent
// W07-W08: submit event, อ่านค่า, push และ render
// W09: updateSummary()
// W10: นับสินค้าใกล้หมดด้วยตนเอง

console.log("JavaScript Ready");

const productName = "Keyboard";
const price = 450;
let quantity = 3;
console.log(productName);
console.log(price);
console.log(quantity);

const products = [
  { id: 1, name: "Keyboard", price: 450, quantity: 3 },
  { id: 2, name: "Mouse", price: 250, quantity: 5 },
  { id: 3, name: "Monitor", price: 3500, quantity: 2 }
];
console.table(products);

function calculateTotal(price, quantity) {
  return price * quantity;
}

function checkStock(quantity) {
  if (quantity === 0) return "สินค้าหมด";
  if (quantity < 5) return "สินค้าใกล้หมด";
  return "สินค้าพร้อมขาย";
}

for (const product of products) {
  const total = calculateTotal(product.price, product.quantity);
  console.log(product.name, total, checkStock(product.quantity));
}

const list = document.querySelector("#productList");
const message = document.querySelector("#message");

function renderProducts() {
  if (!list) return;
  list.replaceChildren();

  for (const product of products) {
    const row = document.createElement("tr");
    const values = [
      product.name,
      product.price,
      product.quantity,
      calculateTotal(product.price, product.quantity),
      checkStock(product.quantity)
    ];

    for (const value of values) {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    }

    list.appendChild(row);
  }
}

function updateSummary() {
  let total = 0;
  let units = 0;
  let lowStock = 0;

  for (const p of products) {
    total += calculateTotal(p.price, p.quantity);
    units += p.quantity;

    if (p.quantity >= 1 && p.quantity <= 4) {
      lowStock++;
    }
  }

  const countEl = document.querySelector("#count");
  const unitsEl = document.querySelector("#units");
  const totalEl = document.querySelector("#total");
  const lowStockEl = document.querySelector("#lowStock");

  if (countEl) countEl.textContent = products.length;
  if (unitsEl) unitsEl.textContent = units;
  if (totalEl) {
    totalEl.textContent = total.toLocaleString("en-US", {
      maximumFractionDigits: 2
    });
  }
  if (lowStockEl) lowStockEl.textContent = lowStock;
}

const form = document.querySelector("#productForm");

if (form) {
  form.addEventListener("submit", event => {
    event.preventDefault();

    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const price = Number(data.get("price"));
    const quantity = Number(data.get("quantity"));

    if (
      !name ||
      !Number.isFinite(price) ||
      price <= 0 ||
      !Number.isInteger(quantity) ||
      quantity < 0
    ) {
      if (message) message.textContent = "ข้อมูลไม่ถูกต้อง";
      return;
    }

    products.push({
      id: products.length + 1,
      name,
      price,
      quantity
    });

    renderProducts();
    updateSummary();
    form.reset();

    if (message) {
      message.textContent = "เพิ่มสินค้าแล้ว (ข้อมูลในหน่วยความจำ)";
    }
  });
}

// แสดงผลครั้งแรกเมื่อโหลดหน้าเว็บ
renderProducts();
updateSummary();