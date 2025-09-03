import { useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  // Add or Update product
  const addOrUpdateProduct = () => {
    if (!name || !price) return;

    if (editingId) {
      // Update existing product
      setProducts(
        products.map((product) =>
          product.id === editingId ? { ...product, name, price } : product
        )
      );
      setEditingId(null);
    } else {
      // Add new product
      setProducts([...products, { id: Date.now(), name, price }]);
    }

    setName("");
    setPrice("");
  };

  // Delete product
  const deleteProduct = (id) => {
    setProducts(products.filter((product) => product.id !== id));
  };

  // Edit product (load values into inputs)
  const editProduct = (product) => {
    setName(product.name);
    setPrice(product.price);
    setEditingId(product.id);
  };

  // Filtered products based on search input
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px", color: "white", background: "#111", minHeight: "100vh" }}>
      <h1>📦 Product Manager</h1>

      <input
        type="text"
        placeholder="Enter product name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Enter price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <button onClick={addOrUpdateProduct}>
        {editingId ? "Update Product" : "Add Product"}
      </button>

      <h2>🔍 Search Products</h2>
      <input
        type="text"
        placeholder="Search by name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: "15px" }}
      />

      <h2>📋 Product List</h2>
      <ul>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <li key={product.id}>
              {product.name} - ₹{product.price}{" "}
              <button onClick={() => editProduct(product)}>✏️ Edit</button>
              <button onClick={() => deleteProduct(product.id)}>❌ Delete</button>
            </li>
          ))
        ) : (
          <p>No products found.</p>
        )}
      </ul>
    </div>
  );
}

export default App;
