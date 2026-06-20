import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";

function Checkout() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [showPopup, setShowPopup] = useState(false);

  // Safely access state
  const { cartItems, total, customerDetails } = state || {};

  const handlePay = () => {
    // Here you would typically trigger your payment API
    setShowPopup(true);
  };

  if (!state) return <div className="p-10">No order details found.</div>;

  return (
    <Layout>
      <div className="max-w-5xl mx-auto p-10 grid md:grid-cols-2 gap-10">
        {/* Left: Order Preview */}
        <div>
          <h2 className="text-2xl font-bold mb-5">Order Preview</h2>
          {cartItems.map((item, index) => (
            <div key={index} className="flex justify-between border-b py-3">
              <span>{item.title} (x{item.quantity})</span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}
          <div className="text-xl font-bold mt-5">Total: ₹{total}</div>
        </div>

        {/* Right: Contact, Payment, and Final Action */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="text-xl font-bold mb-4">Customer Details</h2>
          <p><strong>Name:</strong> {customerDetails.firstName} {customerDetails.lastName}</p>
          <p><strong>Phone:</strong> {customerDetails.phone}</p>
          <p><strong>Address:</strong> {customerDetails.address}</p>
          
          <h2 className="text-xl font-bold mt-6 mb-2">Payment Mode</h2>
          <p className="capitalize">{customerDetails.payment}</p>

          <button
            onClick={handlePay}
            className="mt-8 w-full bg-[#EE3D75] text-white py-3 rounded font-bold"
          >
            Pay
          </button>
        </div>
      </div>

      {/* Success Popup */}
      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-8 rounded-lg text-center">
            <h2 className="text-2xl font-bold text-green-600">Success!</h2>
            <p className="my-4">Your order has been placed successfully.</p>
            <button 
              onClick={() => navigate("/")} 
              className="bg-blue-500 text-white px-6 py-2 rounded"
            >
              Back to Home
            </button>
          </div>
        </div>
      )}
    </Layout>
  );
}

export default Checkout;