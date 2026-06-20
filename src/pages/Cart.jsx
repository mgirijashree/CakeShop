import React, { useMemo, useState } from "react";
import { useNavigate } from 'react-router-dom';
import Layout from "../components/Layout";
import { useCart } from "../context/CartContext";

import pastry1 from "../assets/pastry1.jpg";
import pastry2 from "../assets/pastry2.jpg";
import pastry3 from "../assets/pastry3.jpg";
import pastry4 from "../assets/pastry4.jpg";

import scene1 from "../assets/scene1.jpg";
import scene2 from "../assets/scene2.jpg";
import scene3 from "../assets/scene3.jpg";

function Cart() {
  const { cart } = useCart();
  const navigate = useNavigate();

  const [qty, setQty] = useState(
    cart.map(() => 1)
  );

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    address: "",
    date: "",
    time: "",
    payment: "",
  });

  const [errors, setErrors] =
    useState({});

  const changeQty = (
    index,
    value
  ) => {
    setQty((prev) =>
      prev.map((q, i) =>
        i === index
          ? Math.max(
              1,
              q + value
            )
          : q
      )
    );
  };

  const validate = (
    name,
    value
  ) => {
    let error = "";

    switch (name) {
      case "firstName":
        if (
          value.trim().length < 3
        )
          error =
            "Minimum 3 letters required";
        break;

      case "phone":
        if (
          !/^\d{10}$/.test(
            value
          )
        )
          error =
            "Phone must contain 10 digits";
        break;

      case "address":
        if (
          !value.trim()
        )
          error =
            "Address is required";
        break;

      case "date":
        const today =
          new Date()
            .toISOString()
            .split(
              "T"
            )[0];

        if (
          value <
          today
        )
          error =
            "Past dates not allowed";

        break;

      case "time":
        if (
          form.date
        ) {
          const now =
            new Date();

          const selected =
            new Date(
              `${form.date}T${value}`
            );

          if (
            selected <
            now
          )
            error =
              "Select future time";
        }

        break;

      case "payment":
        if (
          !value
        )
          error =
            "Choose one payment method";
        break;

      default:
        break;
    }

    setErrors(
      (
        prev
      ) => ({
        ...prev,
        [name]:
          error,
      })
    );

    return !error;
  };

  const handleChange = (
    e
  ) => {
    const {
      name,
      value,
    } = e.target;

    setForm(
      (
        prev
      ) => ({
        ...prev,
        [name]:
          value,
      })
    );

    validate(
      name,
      value
    );
  };

 const handleSubmit = () => {
  const fields = ["firstName", "lastName", "phone", "address", "date", "time", "payment"];
  
  let valid = true;
  // Trigger validation for all fields
  fields.forEach((field) => {
    // We create a copy of the validation result
    const isFieldValid = validate(field, form[field]);
    if (!isFieldValid) valid = false;
  });

  if (!valid) {
    alert("Please fill in all required fields correctly.");
    return; // Stop execution here if invalid
  }

  // If valid, prepare data and navigate
  const checkoutData = cart.map((item, index) => ({
    ...item,
    quantity: qty[index]
  }));

  navigate('/checkout', { 
    state: { 
      cartItems: checkoutData, 
      total: total,
      customerDetails: form 
    } 
  });
};


  const subtotal =
    useMemo(
      () =>
        cart.reduce(
          (
            sum,
            item,
            index
          ) =>
            sum +
            item.price *
              qty[
                index
              ],
          0
        ),
      [
        cart,
        qty,
      ]
    );

  const delivery =
    cart.length
      ? 50
      : 0;

  const tax =
    Math.round(
      subtotal *
        0.05
    );

  const total =
    subtotal +
    delivery +
    tax;

  return (
    <Layout>
      <div className="bg-[#FDF6F6] min-h-screen">

        <div className="max-w-7xl mx-auto px-6 py-10">

          <h1 className="text-4xl mb-10 font-semibold">
            Complete Your Checkout
          </h1>

          <div className="grid lg:grid-cols-[2fr_1fr] gap-10">

            {/* LEFT */}

            <div>

              <h2 className="mb-6 text-xl">
                Review Your Order
              </h2>

              {cart.map(
                (
                  item,
                  index
                ) => (
                  <div
                    key={
                      index
                    }
                    className="bg-white rounded-xl p-5 mb-6 flex flex-col sm:flex-row gap-5 items-center"
                  >
                    <img
                      src={
                        item.image
                      }
                      alt={
                        item.title
                      }
                      className="w-[140px] h-[140px] rounded object-cover"
                    />

                    <div className="flex-1">
                      <h3>
                        {
                          item.title
                        }
                      </h3>

                      <p className="text-gray-400">
                        1kg
                      </p>
                    </div>

                    <div>
                      ₹
                      {
                        item.price
                      }
                    </div>

                    <div className="flex border rounded">

                      <button
                        onClick={() =>
                          changeQty(
                            index,
                            -1
                          )
                        }
                        className="px-3"
                      >
                        −
                      </button>

                      <span className="px-4">
                        {
                          qty[
                            index
                          ]
                        }
                      </span>

                      <button
                        onClick={() =>
                          changeQty(
                            index,
                            1
                          )
                        }
                        className="px-3"
                      >
                        +
                      </button>

                    </div>

                  </div>
                )
              )}

              <h2 className="mt-10 mb-6 text-xl">
                Delivery Information
              </h2>

              <div className="grid md:grid-cols-2 gap-5">

                <div>
                  <input
                    name="firstName"
                    placeholder="First Name"
                    value={
                      form.firstName
                    }
                    onChange={
                      handleChange
                    }
                    className="border p-3 rounded w-full"
                  />

                  <p className="text-red-500 text-sm">
                    {
                      errors.firstName
                    }
                  </p>
                </div>

                <input
                  placeholder="Last Name"
                  className="border p-3 rounded"
                />

                <div className="md:col-span-2">

                  <input
                    name="phone"
                    placeholder="Phone Number"
                    value={
                      form.phone
                    }
                    onChange={
                      handleChange
                    }
                    className="border p-3 rounded w-full"
                  />

                  <p className="text-red-500 text-sm">
                    {
                      errors.phone
                    }
                  </p>

                </div>

                <div className="md:col-span-2">

                  <textarea
                    name="address"
                    placeholder="Address"
                    value={
                      form.address
                    }
                    onChange={
                      handleChange
                    }
                    className="border p-3 rounded w-full"
                  />

                  <p className="text-red-500 text-sm">
                    {
                      errors.address
                    }
                  </p>

                </div>

                <div>

                  <input
                    type="date"
                    name="date"
                    value={
                      form.date
                    }
                    onChange={
                      handleChange
                    }
                    className="border p-3 rounded w-full"
                  />

                  <p className="text-red-500 text-sm">
                    {
                      errors.date
                    }
                  </p>

                </div>

                <div>

                  <input
                    type="time"
                    name="time"
                    value={
                      form.time
                    }
                    onChange={
                      handleChange
                    }
                    className="border p-3 rounded w-full"
                  />

                  <p className="text-red-500 text-sm">
                    {
                      errors.time
                    }
                  </p>

                </div>

              </div>

              <h2 className="mt-10 mb-6 text-xl">
                Payment Method
              </h2>

              <div className="space-y-3">

                <label className="block border p-4 rounded">

                  <input
                    type="radio"
                    name="payment"
                    value="online"
                    onChange={
                      handleChange
                    }
                  />

                  <span className="ml-2">
                    Pay Online
                  </span>

                </label>

                <label className="block border p-4 rounded">

                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    onChange={
                      handleChange
                    }
                  />

                  <span className="ml-2">
                    Cash on Delivery
                  </span>

                </label>

                <p className="text-red-500 text-sm">
                  {
                    errors.payment
                  }
                </p>

              </div>

            </div>

            {/* RIGHT */}

            <div>

              <div className="bg-white rounded-xl p-6 sticky top-20">

                <h2 className="text-xl mb-6">
                  Order Summary
                </h2>

                <div className="space-y-4">

                  <div className="flex justify-between">
                    <span>
                      Subtotal
                    </span>

                    <span>
                      ₹
                      {
                        subtotal
                      }
                    </span>
                  </div>

                  <div className="flex justify-between">

                    <span>
                      Delivery
                    </span>

                    <span>
                      ₹
                      {
                        delivery
                      }
                    </span>

                  </div>

                  <div className="flex justify-between">

                    <span>
                      Tax
                    </span>

                    <span>
                      ₹
                      {
                        tax
                      }
                    </span>

                  </div>

                  <hr />

                  <div className="flex justify-between text-[#EE3D75] text-xl font-bold">

                    <span>
                      Total
                    </span>

                    <span>
                      ₹
                      {
                        total
                      }
                    </span>

                  </div>

                </div>

                <button
                  onClick={
                    handleSubmit
                  }
                  className="mt-8 w-full bg-[#EE3D75] text-white py-3 rounded"
                >
                  Place Order
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>
    </Layout>
  );
}

export default Cart;