import React, { useEffect } from "react";
import Home from "./Components/Home";
import Layout from "./Components/Layout";
import Checkout from "./Components/Checkout";
import { Routes, Route } from "react-router-dom";
import Login from "./Components/Login";
import { auth } from "./firebase.js";
import { useStateValue } from "./StateProvider.js";
import Payment from "./Components/Payment";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import Orders from "./Components/Orders/index.js";

{
  /*Public key - all safe */
}
const promise = loadStripe(
  "pk_test_51S6iIUQTXhBiDEBe23sgBzGciglz546ZaVZfg7oAO982TxelYZjQzSqbTeSuuRxkx2IwYs21ppWFiuNWiWYvcj0C00VKooxrHH"
);

function App() {
  const [{}, dispatch] = useStateValue();

  useEffect(() => {
    //only run once when the app component loads
    auth.onAuthStateChanged((authUser) => {
      console.log("THE USER IS >>>", authUser);

      if (authUser) {
        //the user just logged in || the user was logged in
        dispatch({
          type: "SET_USER",
          user: authUser,
        });
      } else {
        //user is logged out
        dispatch({
          type: "SET_USER",
          user: null,
        });
      }
    });
  }, []);

  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/orders" element={<Orders />} />
          <Route
            path="/payment"
            element={
              <Elements stripe={promise}>
                <Payment />
              </Elements>
            }
          />
        </Route>
      </Routes>
    </>
  );
}

export default App;
