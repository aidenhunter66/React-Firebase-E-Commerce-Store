import React from "react";
import "./index.scss";
import { NumericFormat } from "react-number-format";
import { useStateValue } from "../../StateProvider";
import { getBasketTotal } from "../../reducer";
import { useNavigate } from "react-router-dom";

function Subtotal() {
  const navigate = useNavigate();

  const [{ basket }, dispatch] = useStateValue();
  return (
    <div className="subtotal">
      <NumericFormat
        value={getBasketTotal(basket)} //amount getting in passed in
        displayType="text"
        thousandSeparator={true}
        decimalScale={2} //goes to 2 decimal places
        prefix="$"
        //Render text is what text actually shows up.
        renderText={(value) => (
          <p>
            Subtotal ({basket?.length} items): <strong>{value}</strong>
            <small className="subtotal_gift">
              <input type="checkbox" /> This order contains a gift
            </small>
          </p>
        )}
      />

      {/*This allows us to keep the styling of the button while having redirect */}
      <button onClick={(e) => navigate("/payment")}>Proceed to Checkout</button>
    </div>
  );
}

export default Subtotal;
