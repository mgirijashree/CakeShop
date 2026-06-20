import React, { useState } from "react";

// Add onClose prop to communicate with HomePage
function OrderModal({ onClose }) {
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    flavour: "",
    event: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const validateField = (name, value) => {
    let error = "";
    switch (name) {
      case "name":
        if (!value.trim()) error = "Full name required";
        else if (value.trim().length < 3) error = "Minimum 3 letters";
        break;
      case "phone":
        if (!/^\d{10}$/.test(value)) error = "Enter valid 10 digit number";
        break;
      case "flavour":
        if (!value) error = "Select flavour";
        break;
      case "event":
        if (!value) error = "Select event";
        break;
      default: break;
    }
    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: validateField(name, value) });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    Object.keys(form).forEach((key) => {
      newErrors[key] = validateField(key, form[key]);
    });
    setErrors(newErrors);

    if (Object.values(newErrors).every((err) => err === "")) {
      setSuccess(true);
    }
  };

  return (
    <>
      {/* Modal Overlay */}
      {!success ? (
        <div className="fixed inset-0 bg-black/40 z-[9999] flex items-center justify-center p-3">
          <div className="bg-[#E991B5] rounded-xl w-full max-w-[560px] p-7 relative">
            <button onClick={onClose} className="absolute top-4 right-5 text-2xl">×</button>
            <h2 className="text-center text-3xl font-bold">Place Your Order</h2>
            <p className="text-center text-sm mt-2">Fill the details and our team will contact you.</p>
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-sm mb-1">Full Name</label>
                <input name="name" value={form.name} onChange={handleChange} placeholder="John Doe" className="w-full h-10 rounded-md px-3 text-sm bg-[#F9ECEE]" />
                <p className="text-red-700 text-xs mt-1">{errors.name}</p>
              </div>
              <div>
                <label className="block text-sm mb-1">Phone Number</label>
                <input name="phone" value={form.phone} onChange={handleChange} placeholder="9876543210" className="w-full h-10 rounded-md px-3 text-sm bg-[#F9ECEE]" />
                <p className="text-red-700 text-xs mt-1">{errors.phone}</p>
              </div>
              <div>
                <label className="block text-sm mb-1">Select Flavour</label>
                <select name="flavour" value={form.flavour} onChange={handleChange} className="w-full h-10 rounded-md px-3 text-sm bg-[#F9ECEE]">
                  <option value="">Select</option>
                  <option>Chocolate</option>
                  <option>Red Velvet</option>
                  <option>Black Forest</option>
                  <option>Pineapple</option>
                </select>
                <p className="text-red-700 text-xs mt-1">{errors.flavour}</p>
              </div>
              <div>
                <label className="block text-sm mb-1">Event Type</label>
                <select name="event" value={form.event} onChange={handleChange} className="w-full h-10 rounded-md px-3 text-sm bg-[#F9ECEE]">
                  <option value="">Select</option>
                  <option>Birthday</option>
                  <option>Wedding</option>
                  <option>Anniversary</option>
                </select>
                <p className="text-red-700 text-xs mt-1">{errors.event}</p>
              </div>
              <div>
  <label className="block text-sm mb-1 font-medium">
    Special Message
  </label>
  <textarea
    name="message"
    value={form.message}
    onChange={handleChange}
    placeholder="Write any special instructions or messages here..."
    className="
      w-full
      h-24
      rounded-md
      px-3
      py-2
      text-sm
      placeholder:text-xs
      bg-[#F9ECEE]
      resize-none
      border-none
      focus:ring-2
      focus:ring-[#EE3D75]
    "
  />
</div>
              <button type="submit" className="w-full py-3 text-sm rounded-md bg-[#EE3D75] text-white hover:bg-pink-700">Submit Order Request</button>
            </form>
          </div>
        </div>
      ) : (
        // Success Message
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-[9999]">
          <div className="bg-white p-8 rounded-xl text-center w-[360px]">
            <h2 className="text-2xl font-bold text-[#EE3D75]">Thank You ❤️</h2>
            <p className="mt-3 text-sm">Thank you for your query. Our team will get back shortly.</p>
            <button onClick={onClose} className="mt-5 bg-[#EE3D75] text-white px-6 py-2 rounded">Close</button>
          </div>
        </div>
      )}
    </>
  );
}

export default OrderModal;