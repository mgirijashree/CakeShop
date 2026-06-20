import React, { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import ProductCard from "../components/ProductCard";
import OrderModal from "../components/OrderModal";

// Imports
import heroImage from "../assets/Hero.jpg";
import pastry1 from "../assets/pastry1.jpg";
import pastry2 from "../assets/pastry2.jpg";
import pastry3 from "../assets/pastry3.jpg";
import pastry4 from "../assets/pastry4.jpg";
import scene1 from "../assets/scene1.jpg";
import scene2 from "../assets/scene2.jpg";
import scene3 from "../assets/scene3.jpg";
import signature1 from "../assets/signature1.jpg";
import signature2 from "../assets/signature2.jpg";
import signature3 from "../assets/signature3.jpg";
import signature4 from "../assets/signature4.jpg";
import review1 from "../assets/review1.jpg";
import review2 from "../assets/review2.jpg";
import review3 from "../assets/review3.jpg";

const Home = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const cakes = [
    { name: "Chocolate Truffle", price: 850, image: signature1 , description: "Rich dense chocolate layers coated in a  smooth ganache."},
    { name: "Red Velvet", price: 950, image: signature2,description: "Rich dense chocolate layers coated in a  smooth ganache." },
    { name: "Black Forest", price: 750, image: signature3,description: "Rich dense chocolate layers coated in a  smooth ganache." },
    { name: "Pineapple", price: 650, image: signature4,description: "Rich dense chocolate layers coated in a  smooth ganache." },
  ];

  return (
    <div className="w-full overflow-x-hidden">
      <style>{`
        @keyframes zoom {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.08); }
        }
        @keyframes pulse-zoom {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
      `}</style>

      {/* Conditionally render the Modal */}
      {isModalOpen && <OrderModal onClose={() => setIsModalOpen(false)} />}
      
      <Layout>
        {/* Hero Section */}
        <section className="bg-[#F9F4F5] w-full py-12">
          <div className="fixed top-28 left-1/2 -translate-x-1/2 z-50">
            <button className="bg-[#EE3D75] text-white px-6 py-3 md:px-10 md:py-5 rounded-2xl text-xl md:text-3xl font-bold shadow-[0_0_35px_rgba(238,61,117,0.7)] animate-[pulse-zoom_2s_ease-in-out_infinite] transition">
              🎄 Christmas Offer 25%
            </button>
          </div>

          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <span className="inline-block bg-[#F6EDEB] px-4 py-2 rounded-full text-[#7B5A54] font-medium">
                  🍰 Premium Bakery
                </span>
                <h1 className="mt-6 text-4xl sm:text-5xl lg:text-7xl font-bold text-[#3D3033] leading-tight">
                  Freshly Baked <br /> Happiness <br /> Delivered to Your Door
                </h1>
                <p className="mt-6 text-gray-500 text-lg leading-8 max-w-xl">
                  Experience the finest cakes and pastries crafted with love.
                </p>
                {/* Order Now Button Trigger */}
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="mt-8 bg-[#EE3D75] text-white px-8 py-4 rounded-lg hover:bg-[#d63d65] transition"
                >
                  Order Now
                </button>
              </div>
              <div className="overflow-hidden rounded-xl">
                <img src={heroImage} alt="Hero Cake" className="w-full object-cover animate-[zoom_6s_ease-in-out_infinite]" />
              </div>
            </div>
          </div>
        </section>

        {/* Signature Flavours */}
        <section className="py-16 px-6">
          <h2 className="text-4xl text-center mb-10">Our Signature Flavours</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
  {cakes.map((cake) => (
    <ProductCard 
      key={cake.name} 
      title={cake.name} 
      price={cake.price} 
      image={cake.image} 
      description={cake.description} 
    />
  ))}
</div>
        </section>

        {/* Delightful Pastries */}
        <section className="bg-[#F7F1F2] py-16 w-full">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-center text-5xl font-semibold text-[#3D3033] mb-12">Delightful Pastries</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[pastry1, pastry2, pastry3, pastry4].map((img, i) => (
                <Link key={i} to="/pastries">
                  <img src={img} alt={`Pastry ${i+1}`} className="w-full h-[220px] object-cover rounded-lg cursor-pointer transition duration-500 hover:scale-105" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Behind The Scenes */}
        <section className="bg-[#F5EEE5] py-20 w-full">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-center text-5xl font-semibold text-[#3D3033]">Behind the Scenes</h2>
            <div className="grid md:grid-cols-3 gap-12 mt-16">
              {[scene1, scene2, scene3].map((s, i) => (
                <div key={i} className="text-center">
                  <img src={s} alt="Process" className="w-[180px] h-[180px] mx-auto rounded-full object-cover border-4 border-white shadow-lg animate-[zoom_5s_ease-in-out_infinite]" />
                  <h3 className="mt-6 text-xl">{['Baking with Care', 'Artistic Decoration', 'Safe Packaging'][i]}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Delivery Banner */}
        <section className="bg-[#F7F1F2] pb-16 px-6">
          <div className="max-w-6xl mx-auto bg-[#EFB5CF] rounded-lg px-10 py-14 grid md:grid-cols-2 items-center">
            <div>
              <h2 className="text-4xl font-semibold mb-6">Freshness Delivered Quickly</h2>
              <div className="space-y-4 text-lg">
                <p>⚡ Fast delivery within 60 minutes</p>
                <p>📦 Safe and secure packaging</p>
                <p>📍 Live order tracking</p>
              </div>
            </div>
            <div className="text-center text-[80px] md:text-[120px]">🚴</div>
          </div>
        </section>

{/* Customer Reviews */}
      <section className="bg-[#F7F1F2] pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-center text-5xl font-semibold text-[#3D3033] mb-14">
            What Our Customers Say
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white rounded-lg shadow-md p-8 hover:-translate-y-2 hover:shadow-xl transition duration-500">
              <div className="text-[#FFD700] text-xl">★★★★★</div>
              <p className="mt-6 text-gray-500 leading-8">
                "The best chocolate truffle I have ever had!
                The delivery was perfectly on time and the
                packaging kept the cake completely intact."
              </p>
              <div className="flex items-center mt-8">
                <img src={review1} alt="Sarah" className="w-12 h-12 rounded-full object-cover" />
                <div className="ml-4">
                  <h4 className="font-semibold">Sarah Jenkins</h4>
                  <p className="text-gray-400 text-sm">Verified Buyer</p>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-lg shadow-md p-8 hover:-translate-y-2 hover:shadow-xl transition duration-500">
              <div className="text-[#FFD700] text-xl">★★★★★</div>
              <p className="mt-6 text-gray-500 leading-8">
                "We ordered a custom themed cake for my
                daughter's birthday. It looked absolutely
                stunning and tasted heavenly."
              </p>
              <div className="flex items-center mt-8">
                <img src={review2} alt="Michael" className="w-12 h-12 rounded-full object-cover" />
                <div className="ml-4">
                  <h4 className="font-semibold">Michael Roberts</h4>
                  <p className="text-gray-400 text-sm">Event Booking</p>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-lg shadow-md p-8 hover:-translate-y-2 hover:shadow-xl transition duration-500">
              <div className="text-[#FFD700] text-xl">★★★★★</div>
              <p className="mt-6 text-gray-500 leading-8">
                "The macarons are to die for!
                Fresh and the perfect texture.
                The hygiene and quality standards
                are truly impressive."
              </p>
              <div className="flex items-center mt-8">
                <img src={review3} alt="Emily" className="w-12 h-12 rounded-full object-cover" />
                <div className="ml-4">
                  <h4 className="font-semibold">Emily Chen</h4>
                  <p className="text-gray-400 text-sm">Verified Buyer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      </Layout>
    </div>
  );
};

export default Home;