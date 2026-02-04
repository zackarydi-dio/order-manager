// Step 2: Model the Inventory

const inventory = [
  {
    sku: "SKU-001",
    name: "Eco Water Bottle",
    price: 19.99,
    stock: 42
  },
  {
    sku: "SKU-002",
    name: "Reusable Straw Set",
    price: 9.99,
    stock: 15
  },
  {
    sku: "SKU-003",
    name: "Organic Cotton Tote",
    price: 14.99,
    stock: 8
  },
  {
    sku: "SKU-004",
    name: "Bamboo Toothbrush",
    price: 4.99,
    stock: 3
  }
];

inventory.forEach(product => {
  console.log(
    `${product.sku} | ${product.name} | $${product.price.toFixed(2)} | Stock: ${product.stock}`
  );
});

// Step 3: Manage Inventory Changes

inventory.push({
  sku: "SKU-005",
  name: "Solar Phone Charger",
  price: 29.99,
  stock: 10
});

const removedProduct = inventory.pop();
console.log(`Removed product: ${removedProduct.name}`);

// Update price and stock
inventory[0].price = 17.99; // Sale price
inventory[3].stock += 10;   // Restock

// Step 4: Create and Process Orders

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
    items: [
      { sku: "SKU-004", qty: 5 }
    ]
  }
];

function processOrder(order) {
  let total = 0;

  for (let item of order.items) {
    const product = inventory.find(p => p.sku === item.sku);

    if (!product) {
      return `Order ${order.orderId}: Product ${item.sku} not found.`;
    }

    if (product.stock < item.qty) {
      return `Order ${order.orderId}: Insufficient stock for ${product.name}.`;
    }
  }

  for (let item of order.items) {
    const product = inventory.find(p => p.sku === item.sku);
    product.stock -= item.qty;
    total += product.price * item.qty;
  }

  return `Order ${order.orderId} processed. Total: $${total.toFixed(2)}`;
}

orders.forEach(order => {
  console.log(processOrder(order));
});

// Step 5: Reporting & Insights

const totalInventoryValue = inventory.reduce((sum, product) => {
  return sum + product.price * product.stock;
}, 0);

console.log(`Total Inventory Value: $${totalInventoryValue.toFixed(2)}`);

// Low-stock items
const lowStockItems = inventory.filter(product => product.stock <= 5);
console.log("Low Stock Items:", lowStockItems);

// Price list
const priceList = inventory.map(product => {
  return `${product.sku} — $${product.price.toFixed(2)}`;
});

console.log("Price List:", priceList);
