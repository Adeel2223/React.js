import React, { useState } from "react";
import { createOrder } from "./api/orderApi";

function OrderForm({ userId, cartProducts, totalPrice }) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);

  const handleOrder = async () => {
    setLoading(true);

    const orderData = {
      user: userId,
      products: cartProducts,
      totalPrice: totalPrice,
      paymentStatus: "pending",
    };

    const result = await createOrder(orderData);

    if (result) {
      setSuccess("Order created successfully!");
    } else {
      setSuccess("Order creation failed.");
    }

    setLoading(false);
  };

  return (
    <div>
      <button onClick={handleOrder} disabled={loading}>
        {loading ? "Processing..." : "Place Order"}
      </button>
      {success && <p>{success}</p>}
    </div>
  );
}

export default OrderForm;
