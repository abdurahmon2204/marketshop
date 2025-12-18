import React, { useEffect, useState } from "react";
import { useParams,useNavigate } from "react-router-dom";
import "./OneProduct.css";

function OneProduct() {
  let { id } = useParams();
  const [product, setProduct] = useState({});
  const [imgIndex, setImgIndex] = useState(0);
  const [size, setSize] = useState("M");
  const [count, setCount] = useState(1);
  const navigate=useNavigate();

  useEffect(() => {
    fetch("https://dummyjson.com/products/" + id)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, []);

  const images = product.images || [];

  const nextImg = () => {
    if (images.length === 0) return;
    setImgIndex((prev) => (prev + 1) % images.length);
  };

  const prevImg = () => {
    if (images.length === 0) return;
    setImgIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleAddToCart = () => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push({
    id: product.id,
    title: product.title,
    price: product.price,
    count: count,
    size: size,
    thumbnail: product.thumbnail
  });

  localStorage.setItem("cart", JSON.stringify(cart));

  navigate("/cart");
};
  return (
    <div className="one-page">
      <div className="one-wrap">
        <div className="carousel">
          {images.length > 0 && (
            <>
              <img src={images[imgIndex]} alt={product.title || ""} />
              <button className="nav left" onClick={prevImg}>‹</button>
              <button className="nav right" onClick={nextImg}>›</button>
            </>
          )}
        </div>

        <div className="info">
          <h1>{product.title}</h1>
          <p className="desc">{product.description}</p>
          <h2>${product.price}</h2>

          <div className="sizes">
            {["S", "M", "L", "XL"].map((s) => (
              <button
                key={s}
                className={size === s ? "size active" : "size"}
                onClick={() => setSize(s)}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="count">
            <button onClick={() => count > 1 && setCount(count - 1)}>-</button>
            <span>{count}</span>
            <button onClick={() => setCount(count + 1)}>+</button>
          </div>

          <button className="add" onClick={() => handleAddToCart()}>Add to cart</button>
        </div>
      </div>
    </div>
  );
}

export default OneProduct;
