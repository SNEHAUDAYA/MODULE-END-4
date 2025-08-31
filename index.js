const express = require("express");
const app = express();
app.use(express.json());

const PORT = 3001;
let products = [
  { id: 1, name: "watch", price: 300, category: "electronics", stock: 10 },
  { id: 2, name: "mobile", price: 30000, category: "electronics", stock: 7 },
];

let nextId = 3;

app.post("/products/add", (req, res) => {
  const { name, price, category, stock } = req.body;

  if (!name || !price || !category || !stock) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const newProduct = {
    id: nextId++,
    name,
    price,
    category,
    stock,
  };

  products.push(newProduct);
  res.status(201).json({ message: "Product added successfully", product: newProduct });
});

app.get("/products", (req, res) => {
  res.status(200).json(products);
});


app.put("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const { name, price, category, stock } = req.body;

  const productIndex = products.findIndex((data) => data.id === id);

  if (productIndex === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  if (!name && !price && !category && !stock) {
    return res.json({ message: "At least one field is required to update" });
  }

  products[productIndex] = {
    ...products[productIndex],
    ...(name && { name }),
    ...(price && { price }),
    ...(category && { category }),
    ...(stock && { stock }),
  };

  res.status(200).json({ message: "Product updated successfully", product: products[productIndex] });
});


app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  const productsLength = products.length;
  products = products.filter((data) => data.id !== id);

  if (products.length === productsLength) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json({ message: "Product deleted successfully" });
});


app.listen(PORT, () => {
  console.log(`🚀 Server is running at http://localhost:${PORT}`);
});
