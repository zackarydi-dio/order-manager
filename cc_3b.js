const inventory = [
  { sku: "SKU-001", name: "Eco Water Bottle", price: 19.99, stock: 42 },
  { sku: "SKU-002", name: "Reusable Straw Set", price: 9.99, stock: 15 },
  { sku: "SKU-003", name: "Organic Cotton Tote", price: 14.99, stock: 8 },
  { sku: "SKU-004", name: "Bamboo Toothbrush", price: 4.99, stock: 3 }
];

const orders = [
  {
    orderId: "ORD-1001",
    items: [
      { sku: "SKU-001", qty: 2 },
      { sku: "SKU-003", qty: 1 }
    ]
  },
  {
    orderId: "ORD-1002",
    items: [{ sku: "SKU-004", qty: 5 }]
  }
];

const outputElement = typeof document !== "undefined" ? document.getElementById("output") : null;

function formatLine(text) {
  return `> ${text}`;
}

function print(message) {
  const formatted = typeof message === "string" ? message : JSON.stringify(message, null, 2);

  if (outputElement) {
    outputElement.textContent += `${formatted}\n`;
  }

  if (typeof console !== "undefined" && console.log) {
    console.log(formatted);
  }
}

function findProduct(sku) {
  return inventory.find(item => item.sku === sku) || null;
}

function addProduct(product) {
  if (findProduct(product.sku)) {
    return false;
  }

  inventory.push(product);
  return true;
}

function removeProductBySku(sku) {
  const index = inventory.findIndex(item => item.sku === sku);
  if (index === -1) {
    return null;
  }

  return inventory.splice(index, 1)[0];
}

function updateProductStock(sku, quantity) {
  const product = findProduct(sku);
  if (!product) {
    return false;
  }

  product.stock = Math.max(0, product.stock + quantity);
  return true;
}

function describeInventory() {
  return inventory.map(product => {
    return `${product.sku} | ${product.name} | $${product.price.toFixed(2)} | Stock: ${product.stock}`;
  });
}

function processOrder(order) {
  let total = 0;

  for (const item of order.items) {
    const product = findProduct(item.sku);
    if (!product) {
      return `Order ${order.orderId}: Product ${item.sku} not found.`;
    }

    if (product.stock < item.qty) {
      return `Order ${order.orderId}: Insufficient stock for ${product.name}.`;
    }
  }

  for (const item of order.items) {
    const product = findProduct(item.sku);
    product.stock -= item.qty;
    total += product.price * item.qty;
  }

  return `Order ${order.orderId} processed successfully. Total: $${total.toFixed(2)}`;
}

function calculateInventoryValue() {
  return inventory.reduce((sum, product) => sum + product.price * product.stock, 0);
}

function getLowStockItems(threshold = 5) {
  return inventory.filter(product => product.stock <= threshold);
}

function displayDashboard() {
  print(formatLine("Current Inventory:"));
  describeInventory().forEach(line => print(line));
  print("");

  addProduct({ sku: "SKU-005", name: "Solar Phone Charger", price: 29.99, stock: 10 });
  const removed = removeProductBySku("SKU-005");
  if (removed) {
    print(formatLine(`Removed ${removed.name} from inventory after testing add/remove behavior.`));
  }

  updateProductStock("SKU-004", 10);

  print(formatLine("Order Processing Results:"));
  orders.forEach(order => print(processOrder(order)));
  print("");

  print(formatLine(`Total inventory value: $${calculateInventoryValue().toFixed(2)}`));
  print(formatLine("Low stock items:"));
  getLowStockItems().forEach(product => print(`${product.sku} • ${product.name} • Stock: ${product.stock}`));
  print("");

  print(formatLine("Pricing Overview:"));
  inventory.forEach(product => print(`${product.sku} — $${product.price.toFixed(2)}`));
}

displayDashboard();
