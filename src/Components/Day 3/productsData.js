// Central product data storage
// Using an array because we need to iterate over products in ProductList
// and access individual products by id — keeps data separate from components

export const products = [
  {
    id: 1,
    name: "Laptop",
    price: 999,
    description:
      "High-performance laptop with 16GB RAM, perfect for development and design work.",
    imageUrl: "https://via.placeholder.com/400x300?text=Laptop",
    category: "Electronics",
  },
  {
    id: 2,
    name: "Wireless Mouse",
    price: 29,
    description:
      "Ergonomic wireless mouse with long battery life and smooth tracking.",
    imageUrl: "https://via.placeholder.com/400x300?text=Mouse",
    category: "Accessories",
  },
  {
    id: 3,
    name: "USB-C Hub",
    price: 49,
    description:
      "7-in-1 USB-C hub with multiple ports for connectivity and fast data transfer.",
    imageUrl: "https://via.placeholder.com/400x300?text=USB+Hub",
    category: "Accessories",
  },
  {
    id: 4,
    name: "Monitor",
    price: 299,
    description:
      "4K ultra-wide monitor, 34 inches, perfect for multi-tasking and content creation.",
    imageUrl: "https://via.placeholder.com/400x300?text=Monitor",
    category: "Electronics",
  },
  {
    id: 5,
    name: "Mechanical Keyboard",
    price: 159,
    description:
      "RGB mechanical keyboard with custom switches, tactile feedback for typing.",
    imageUrl: "https://via.placeholder.com/400x300?text=Keyboard",
    category: "Accessories",
  },
];
