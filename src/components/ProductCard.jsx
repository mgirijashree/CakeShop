import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

// Added 'description' to the prop destructuring
const ProductCard = ({ id, title, price, image, description }) => { 
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleCart = () => {
    addToCart({
      id: id || Date.now(), 
      title,
      price,
      image,
      quantity: 1, 
    });

    setOpen(true);
  };

  return (
    <>
      <div className="bg-white rounded-xl overflow-hidden shadow-md border border-transparent hover:border-[#EE3D75] hover:-translate-y-3 hover:shadow-2xl transition-all duration-300 ease-out group">
        <div className="overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-[250px] object-cover transition duration-700 group-hover:scale-110"
          />
        </div>

        <div className="p-5 text-left"> {/* Changed text-center to text-left */}
          <h3 className="text-xl font-semibold text-[#EE3D75] transition-colors">
            {title}
          </h3>
          
          {/* Added description paragraph */}
          <p className="text-gray-500 text-sm mt-2 mb-4 leading-relaxed">
            {description}
          </p>

          <p className="text-[#EE3D75] font-bold text-lg mb-4">
            ₹{price}
          </p>

          <button
            onClick={handleCart}
            className="w-full bg-[#EE3D75] text-white py-3 rounded-lg font-medium hover:bg-[#d62e63] transition-all duration-200"
          >
            ADD TO CART
          </button>
        </div>
      </div>

      {/* Modal remains the same */}
      {open && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-xl text-center w-[350px] shadow-2xl">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Item Added To Cart 🎉</h2>
            <div className="flex justify-center gap-4">
              <button onClick={() => navigate("/cart")} className="bg-[#EE3D75] text-white px-5 py-2 rounded-lg">View Cart</button>
              <button onClick={() => setOpen(false)} className="border border-gray-300 text-gray-600 px-5 py-2 rounded-lg">Close</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductCard;