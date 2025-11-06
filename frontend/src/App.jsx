import { useState, useEffect } from "react";
import "./App.css";
import Product from "./Product.jsx";

function App() {
  const [products, setProducts] = useState();
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch("http://localhost:5000/products");
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    }

    fetchProducts();
  }, []);

  if (!products) {
    return <div>Loading products...</div>;
  }

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const sorted =
    sort === "price-low"
      ? [...filtered].sort((a, b) => a.price - b.price)
      : sort === "price-high"
      ? [...filtered].sort((a, b) => b.price - a.price)
      : filtered;

  return (
    <>
      <h1>Products List</h1>
      <div style={{ marginBottom: 16 }}>
        <input
          type="text"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          style={{ marginLeft: 8 }}
        >
          <option value="">Sort</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
      </div>
      {sorted.length === 0 ? (
        <div>No products match your search.</div>
      ) : (
        <ul>
          {sorted.map((product) => (
            <li key={product.id}>
              <Product product={product} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default App;
