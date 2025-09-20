import React from "react";
import "./index.scss";
import moment from "moment";
import CheckoutProduct from "../CheckoutProduct";
import { NumericFormat } from "react-number-format";

function index({ order }) {
  return (
    <div className="order">
      <h2>Order</h2>
      <p>{moment.unix(order.data.created).format("MMMM Do YYYY, h:mma")}</p>

      <p className="order_id">
        <small>{order.id}</small>
      </p>
      {order.data.basket?.map((item) => (
        <CheckoutProduct
          id={item.id}
          title={item.title}
          image={item.image}
          price={item.price}
          rating={item.rating}
          hideButton={true}
        />
      ))}
      <NumericFormat
        renderText={(value) => (
          <h3 className="order_total">Order total: {value}</h3>
        )}
        value={order.data.amount / 100}
        displayType="text"
        thousandSeparator={true}
        decimalScale={2}
        prefix="$"
      />
    </div>
  );
}

export default index;
