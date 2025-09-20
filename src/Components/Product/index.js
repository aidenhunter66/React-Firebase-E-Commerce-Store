import React from "react";
import "./index.scss";
import { useStateValue } from "../../StateProvider";

function Product({ title, image, price, rating, id }) {
  const [{ cart }, dispatch] = useStateValue();

  const addToCart = () => {
    //dispatch the item into the data layer
    dispatch({
      type: "ADD_TO_CART",
      item: {
        id: id,
        title: title,
        image: image,
        price: price,
        rating: rating,
      },
    });
  };

  return (
    <div className="product">
      <div className="product_info">
        <p>{title}</p>
        <p className="product_price">
          <small>$</small>
          <strong>{price}</strong>
        </p>
        <div className="product_rating">
          {Array.from({ length: rating }).map((_, i) => (
            <span key={i}>⭐</span>
          ))}
        </div>
      </div>
      <img src={image} alt="" />
      <button onClick={addToCart}>Add to Cart</button>
    </div>
  );
}

export default Product;
