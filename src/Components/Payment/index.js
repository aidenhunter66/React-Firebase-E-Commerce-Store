import React, { useEffect, useState } from "react";
import "./index.scss";
import { useStateValue } from "../../StateProvider";
import CheckoutProduct from "../CheckoutProduct";
import { Link, useNavigate } from "react-router-dom"; // ✅ removed Navigate (you don’t use it)
import { useElements, useStripe, CardElement } from "@stripe/react-stripe-js";
import { NumericFormat } from "react-number-format";
import { getBasketTotal } from "../../reducer";
import axios from "../../axios";
import { db } from "../../firebase.js";

function Payment() {
  const [{ basket, user }, dispatch] = useStateValue();
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();

  const [error, setError] = useState(null);
  const [disabled, setDisabled] = useState(true);
  const [succeeded, setSucceeded] = useState(false);
  const [processing, setProcessing] = useState("");
  const [clientSecret, setClientSecret] = useState("");

  // runs when basket changes
  useEffect(() => {
    const getClientSecret = async () => {
      try {
        const response = await axios({
          method: "post",
          url: `/payments/create?total=${getBasketTotal(basket) * 100}`,
        });
        console.log("API response >>>", response.data);
        setClientSecret(response.data.clientSecret);
      } catch (err) {
        console.error("Error fetching client secret:", err);
      }
    };

    if (basket?.length > 0) {
      getClientSecret();
    }
  }, [basket]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setProcessing(true);
    setError(null);

    try {
      // sanity guards
      if (!stripe || !elements) {
        setProcessing(false);
        setError("Stripe.js has not loaded yet.");
        console.error("Stripe/elements not ready.");
        return;
      }
      if (!clientSecret) {
        setProcessing(false);
        setError("No client secret yet.");
        console.error("No clientSecret available.");
        return;
      }

      const card = elements.getElement(CardElement);
      if (!card) {
        setProcessing(false);
        setError("Card element not found.");
        console.error("CardElement missing.");
        return;
      }

      // Confirm payment with Stripe
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: { card },
      });

      console.log("confirmCardPayment result:", result);

      if (result.error) {
        // 402 / card_error etc. will land here
        console.error("Stripe confirm error:", result.error);
        setError(result.error.message || "Payment failed.");
        setProcessing(false);
        return; // IMPORTANT: don't touch paymentIntent when there is an error
      }

      const { paymentIntent } = result;

      if (!paymentIntent) {
        console.error("No paymentIntent returned:", result);
        setError("No payment intent returned from Stripe.");
        setProcessing(false);
        return;
      }

      // Optional: ensure user is logged in before writing
      if (!user?.uid) {
        console.warn("No user uid; skipping Firestore write.");
      } else {
        await db
          .collection("users")
          .doc(user.uid)
          .collection("orders")
          .doc(paymentIntent.id)
          .set({
            basket,
            amount: paymentIntent.amount,
            created: paymentIntent.created,
            status: paymentIntent.status,
          });
      }

      setSucceeded(true);
      setProcessing(false);
      setError(null);

      dispatch({ type: "EMPTY_BASKET" });
      navigate("/orders");
    } catch (err) {
      console.error("handleSubmit fatal error:", err);
      setError(err?.message || "Something went wrong completing your payment.");
      setProcessing(false);
    }
  };

  const handleChange = (event) => {
    setDisabled(event.empty);
    setError(event.error ? event.error.message : "");
  };

  return (
    <div className="payment">
      <div className="payment_container">
        <h1>
          Checkout (<Link to="/checkout">{basket?.length} items</Link>)
        </h1>

        {/* Delivery address */}
        <div className="payment_section">
          <div className="payment_title">
            <h3>Delivery address</h3>
          </div>
          <div className="payment_address">
            <p>{user?.email}</p>
            <p>123 React Ave.</p>
            <p>Los Angeles, CA</p>
          </div>
        </div>

        {/* Review items */}
        <div className="payment_section">
          <div className="payment_title">
            <h3>Review Items and delivery</h3>
          </div>
          <div className="payment_items">
            {basket.map((item) => (
              <CheckoutProduct
                key={item.id}
                id={item.id}
                title={item.title}
                image={item.image}
                price={item.price}
                rating={item.rating}
              />
            ))}
          </div>
        </div>

        {/* Payment method */}
        <div className="payment_section">
          <div className="payment_title">
            <h3>Payment Method</h3>
          </div>
          <div className="payment_details">
            <form onSubmit={handleSubmit}>
              <CardElement onChange={handleChange} />

              <div className="payment_priceContaner">
                <NumericFormat
                  value={getBasketTotal(basket)}
                  displayType="text"
                  thousandSeparator={true}
                  decimalScale={2}
                  prefix="$"
                  renderText={(value) => (
                    <p>
                      Order Total: <strong>{value}</strong>
                    </p>
                  )}
                />
                <button disabled={processing || disabled || succeeded}>
                  <span>{processing ? <p>Processing</p> : "Buy Now"}</span>
                </button>
              </div>

              {/* Errors */}
              {error && <div>{error}</div>}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Payment;
