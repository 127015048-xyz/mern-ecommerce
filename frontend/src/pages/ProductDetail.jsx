import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { CartContext } from "../context/CartContext";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
      } catch (err) {
        setError("Product not found.");
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, Number(qty));
    navigate("/cart");
  };

  if (error) return <div className="container"><p className="error">{error}</p></div>;
  if (!product) return <div className="container"><p>Loading...</p></div>;

  return (
    <div className="container">
      <div style={{ display: "flex", gap: "30px", flexWrap: "wrap" }}>
        <img src={product.image} alt={product.name} style={{ width: "300px", borderRadius: "10px" }} />
        <div style={{ flex: 1, minWidth: "260px" }}>
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <p className="price">${product.price.toFixed(2)}</p>
          <p>{product.countInStock > 0 ? `In Stock (${product.countInStock})` : "Out of Stock"}</p>

          {product.countInStock > 0 && (
            <>
              <label>Quantity:</label>
              <select value={qty} onChange={(e) => setQty(e.target.value)} style={{ maxWidth: "100px" }}>
                {[...Array(product.countInStock).keys()].slice(0, 10).map((x) => (
                  <option key={x + 1} value={x + 1}>{x + 1}</option>
                ))}
              </select>
              <br />
              <button onClick={handleAddToCart}>Add to Cart</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
