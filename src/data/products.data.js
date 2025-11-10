// Simple in-memory products store (barang elektronik)
let products = [
  { id: 1, name: 'Laptop ASUS Vivobook', price: 8500000, stock: 7 },
  { id: 2, name: 'Logitech Wireless Mouse', price: 250000, stock: 15 },
  { id: 3, name: 'Mechanical Keyboard Redragon', price: 550000, stock: 9 }
];

// Helper untuk menambah ID otomatis
function getNextId() {
  return products.length ? Math.max(...products.map(p => p.id)) + 1 : 1;
}

module.exports = {
  products,
  getNextId
};
