import React, { useState } from 'react'; 
import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';
import OrderModal from '../components/OrderModal';

// Imports
import HeroImg from '../assets/Hero.jpg';
import signature1 from '../assets/signature1.jpg'; 
import chocolateTruffleImg from '../assets/ChocolateTruffle.jpg';
import redVelvetImg from '../assets/RedVelvet.jpg';
import blackForestImg from '../assets/BlackForest.jpg';
import pineappleImg from '../assets/Pineapple.jpg';
import redVelvetCake from '../assets/RedVelvetCake.jpg';
import blackForest1 from '../assets/BlackForest1.jpg';
import scene1 from '../assets/scene1.jpg';
import scene2 from '../assets/scene2.jpg';
import scene3 from '../assets/scene3.jpg';
import review1 from '../assets/review1.jpg';
import review2 from '../assets/review2.jpg';
import review3 from '../assets/review3.jpg';

const cakes = [
  { id: 1, name: 'Chocolate Truffle', price: '550', image: chocolateTruffleImg, 
    description: "Rich dense chocolate layers coated in a  smooth ganache."
  },
  { id: 2, name: 'Red Velvet', price: '650', image: redVelvetImg,
       description: "Rich dense chocolate layers coated in a  smooth ganache."
  },
  { id: 3, name: 'Black Forest', price: '550', image: blackForestImg ,
        description: "Rich dense chocolate layers coated in a  smooth ganache."
          },
  { id: 4, name: 'Pineapple', price: '550', image: pineappleImg ,
        description: "Rich dense chocolate layers coated in a  smooth ganache."
  },
  { id: 5, name: 'Red Velvet Cake', price: '550', image: redVelvetImg,
        description: "Rich dense chocolate layers coated in a  smooth ganache."
   }, 
  { id: 6, name: 'Red Velvet', price: '650', image: redVelvetCake, 
        description: "Rich dense chocolate layers coated in a  smooth ganache."
   },
  { id: 7, name: 'Black Forest', price: '550', image: blackForest1,    
     description: "Rich dense chocolate layers coated in a  smooth ganache." },
  { id: 8, name: 'Pineapple', price: '550', image: pineappleImg,
        description: "Rich dense chocolate layers coated in a  smooth ganache."
   },
];

const Cake = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <Layout>
      <style>{`
        @keyframes zoom {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        .animate-zoom {
          animation: zoom 3s ease-in-out infinite;
        }
      `}</style>

      {/* Modal */}
      {isModalOpen && <OrderModal onClose={() => setIsModalOpen(false)} />}

       
     <style>{`
        @keyframes auto-zoom {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        .zoom-animation {
          animation: auto-zoom 3s ease-in-out infinite;
        }
      `}</style>

      {/* Hero Image Gallery Section with zoom-animation class added */}
      <section className="w-full py-8">
        <div className="max-w-7xl mx-auto px-6 flex justify-center items-center gap-6">
          <img 
            src={HeroImg} 
            alt="Cake 1" 
            className="zoom-animation w-1/2 md:w-[400px] h-[300px] md:h-[400px] rounded-2xl object-cover shadow-lg" 
          />
          <img 
            src={signature1} 
            alt="Cake 2" 
            className="zoom-animation w-1/2 md:w-[400px] h-[300px] md:h-[400px] rounded-2xl object-cover shadow-lg" 
          />
        </div>
      </section>



     <h1 className="text-4xl font-bold text-[#ED4F78] mb-12 px-6">
  The Cake Flavours
</h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-6">
        {cakes.map((cake) => (
  <ProductCard 
    key={cake.id} 
    id={cake.id} 
    title={cake.name} 
    price={cake.price} 
    image={cake.image} 
    description={cake.description} 
  />
))}
      </div>

      {/* Customer Reviews */}
      <section className="bg-[#F7F1F2] py-20 mt-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-center text-5xl font-semibold text-[#3D3033] mb-14">What Our Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[review1, review2, review3].map((img, i) => (
              <div key={i} className="bg-white rounded-lg shadow-md p-8 hover:-translate-y-2 hover:shadow-xl transition duration-500">
                <div className="text-[#FFD700] text-xl">★★★★★</div>
                <p className="mt-6 text-gray-500 leading-8">"Exquisite taste and perfectly presented. Highly recommended!"</p>
                <div className="flex items-center mt-8">
                  <img src={img} alt="User" className="w-12 h-12 rounded-full object-cover" />
                  <div className="ml-4">
                    <h4 className="font-semibold">Customer {i + 1}</h4>
                    <p className="text-gray-400 text-sm">Verified Buyer</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Behind The Scenes */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-center text-5xl font-semibold text-[#3D3033]">Behind the Scenes</h2>
          <div className="grid md:grid-cols-3 gap-12 mt-16">
            {[scene1, scene2, scene3].map((s, i) => (
              <div key={i} className="text-center">
                <img src={s} alt="Process" className="w-[180px] h-[180px] mx-auto rounded-full object-cover border-4 border-white shadow-lg" />
                <h3 className="mt-6 text-xl">{['Baking with Care', 'Artistic Decoration', 'Safe Packaging'][i]}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Book Now Section */}
<section className="py-16 md:py-20 bg-[#FDF7F7] w-full">
  <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-12">
    
    {/* Image Container: Using the imported 'scene1' and 'scene2' variables */}
    <div className="flex gap-4 w-full lg:w-1/2 justify-center lg:justify-start">
      <img 
        src={scene1} 
        alt="Cake Decoration" 
        className="w-[45%] h-64 md:h-80 rounded-2xl object-cover shadow-lg" 
      />
      <img 
        src={scene2} 
        alt="Baking Process" 
        className="w-[45%] h-64 md:h-80 rounded-2xl object-cover shadow-lg" 
      />
    </div>
    
    {/* Text Content */}
    <div className="flex-1 text-center lg:text-left w-full">
      <span className="inline-block bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
        🎉 Special Events
      </span>
      <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-6 leading-tight text-[#3D3033]">
        We accept birthday party & orders
      </h2>
      <p className="text-gray-600 mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed">
        Make your celebrations unforgettable with our exquisite range of custom cakes. 
        From intimate birthdays to grand gatherings, we bring your sweet visions to life.
      </p>
      
      {/* Feature List */}
      <div className="mb-8 space-y-2 text-left inline-block lg:block">
        <p className="flex items-center gap-2">✅ Customized Birthday Cakes</p>
        <p className="flex items-center gap-2">✅ Unique Themed Designs</p>
        <p className="flex items-center gap-2">✅ Bulk Party Orders & Dessert Tables</p>
      </div>

      <button 
        onClick={() => setIsModalOpen(true)}
        className="w-full lg:w-auto bg-[#ED4F78] text-white px-10 py-4 rounded-lg font-semibold hover:bg-[#d63d65] transition shadow-md"
      >
        Book Now
      </button>
    </div>
  </div>
</section>



    </Layout>
  );
};

export default Cake;