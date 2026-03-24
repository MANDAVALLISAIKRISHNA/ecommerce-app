import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [products, setProducts] = useState([]);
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

  const deleteProduct = async (id) => {
    try {
      await API.delete(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      console.error("Delete error:", err);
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
                <button onClick={() => deleteProduct(p.id)}>Delete</button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;