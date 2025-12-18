import React, { useEffect, useState } from "react";
import "./Product.css";
import { Link, useNavigate } from "react-router-dom";

function Product() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((item) => {
        setProducts(item.products);
        setTimeout(() => setLoading(false), 300);
      });
  }, []);

  const handleAddToCart = (item) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
      id: item.id,
      title: item.title,
      price: item.price,
      count: 1,
      thumbnail: item.thumbnail
    });

    localStorage.setItem("cart", JSON.stringify(cart));
    navigate("/cart");
  };

  return (
    <div className="page">
      <h1 className="title">🛍️ Products</h1>

      {loading ? (
        <div className="loader-box">
          <span className="loader"></span>
        </div>
      ) : (
        <div className="grid">
          {products.map((item) => (
            <div className="card" key={item.id}>
              <img src={item.thumbnail} alt={item.title} />
              <Link to={"/product/" + item.id}>
                <h2>{item.title}</h2>
              </Link>
              <p>{item.description}</p>

              <div className="card-footer">
                <span>${item.price}</span>
                <button onClick={() => handleAddToCart(item)}>Buy</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Product;
