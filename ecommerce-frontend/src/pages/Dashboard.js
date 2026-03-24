import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: ""
  });
  const [editId, setEditId] = useState(null);

  const role = localStorage.getItem("role");
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  const addProduct = async () => {
    try {
      await API.post("/products", product);
      setProduct({ name: "", description: "", price: "" });
      fetchProducts();
    } catch (err) {
      console.error("Error adding product:", err);
    }
  };

  const deleteProduct = async (id) => {
    try {
      await API.delete(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      console.error("Error deleting product:", err);
    }
  };

  const editProduct = (p) => {
    setEditId(p.id);
    setProduct({
      name: p.name,
      description: p.description,
      price: p.price
    });
  };

  const updateProduct = async () => {
    try {
      await API.put(`/products/${editId}`, product);
      setEditId(null);
      setProduct({ name: "", description: "", price: "" });
      fetchProducts();
    } catch (err) {
      console.error("Error updating product:", err);
    }
  };

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>Products Dashboard</h2>
        <div>
          <button onClick={() => navigate("/profile")} style={{ marginRight: "10px" }}>
            Profile
          </button>
          <button onClick={logout}>Logout</button>
        </div>
      </div>

      {role === "ADMIN" && (
        <div style={{ marginBottom: "20px", border: "1px solid #ccc", padding: "15px", borderRadius: "10px" }}>
          <h3>{editId ? "Update Product" : "Add Product"}</h3>

          <input
            type="text"
            placeholder="Product Name"
            value={product.name}
            onChange={(e) => setProduct({ ...product, name: e.target.value })}
            style={{ marginRight: "10px", padding: "8px" }}
          />

          <input
            type="text"
            placeholder="Description"
            value={product.description}
            onChange={(e) => setProduct({ ...product, description: e.target.value })}
            style={{ marginRight: "10px", padding: "8px" }}
          />

          <input
            type="number"
            placeholder="Price"
            value={product.price}
            onChange={(e) => setProduct({ ...product, price: e.target.value })}
            style={{ marginRight: "10px", padding: "8px" }}
          />

          {editId ? (
            <button onClick={updateProduct}>Update Product</button>
          ) : (
            <button onClick={addProduct}>Add Product</button>
          )}
        </div>
      )}

      {products.length === 0 ? (
        <p>No products found</p>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
          {products.map((p) => (
            <div
              key={p.id}
              style={{
                border: "1px solid #ccc",
                borderRadius: "10px",
                padding: "15px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
              }}
            >
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <p><strong>₹ {p.price}</strong></p>

              {role === "ADMIN" && (
                <>
                  <button onClick={() => editProduct(p)} style={{ marginRight: "10px" }}>
                    Edit
                  </button>
                  <button onClick={() => deleteProduct(p.id)}>Delete</button>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;