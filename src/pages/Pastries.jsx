import React, { useState } from 'react';
import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';
import OrderModal from '../components/OrderModal';


import pastry5 from "../assets/pastry5.png";
import pastry6 from "../assets/pastry6.png";
import pastry7 from "../assets/pastry7.png";
import pastry8 from "../assets/pastry8.png";
import pastry9 from "../assets/pastry9.png";
import pastry10 from "../assets/pastry10.png";
import pastry11 from "../assets/pastry11.png";
import pastry12 from "../assets/pastry12.png";
import pastry13 from "../assets/pastry13.png";
import pastry14 from "../assets/pastry14.png";
import pastry15 from "../assets/pastry15.png";
import pastry16 from "../assets/pastry16.jpg";
import pastry17 from "../assets/pastry17.jpg";
import pastry18 from "../assets/pastry18.jpg";

import review1 from "../assets/review1.jpg";
import review2 from "../assets/review2.jpg";
import review3 from "../assets/review3.jpg";
import scene1 from "../assets/scene1.jpg";
import scene2 from "../assets/scene2.jpg";
import scene3 from "../assets/scene3.jpg";

const Pastries = () => {
  const [activeCategory, setActiveCategory] = useState('All Pastries');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const pastriesData = [
  {
    id: 1,
    title: "Croissant",
    price: 95,
    image: pastry5,
    category: "Flaky",
    description:
      "Fresh, butter-layered pastry baked to a golden brown.",
  },

  {
    id: 2,
    title: "Chocolate Eclair",
    price: 110,
    image: pastry14,
    category: "Choco",
    description:
      "Delicate choux pastry filled with rich cream and chocolate.",
  },

  {
    id: 3,
    title: "Strawberry Tart",
    price: 180,
    image: pastry6,
    category: "Seasonal",
    description:
      "Sweet, buttery crust filled with custard and fresh berries.",
  },

  {
    id: 4,
    title: "Cream Puff",
    price: 100,
    image: pastry7,
    category: "Choco",
    description:
      "Light, airy choux filled with smooth cream.",
  },

  {
    id: 5,
    title: "Baklava",
    price: 150,
    image: pastry8,
    category: "Flaky",
    description:
      "Layers of phyllo, honey, and chopped nuts.",
  },

  {
    id: 6,
    title: "Apple Turnover",
    price: 110,
    image: pastry9,
    category: "Flaky",
    description:
      "Crispy pastry filled with caramelized apples.",
  },

 
  {
    id: 7,
    title: "Cream Puff",
    price: 100,
    image: pastry10,
    category: "Choux",
    description:
      "Tender danish pastry nestling a heart of sweet cream cheese and a hint of lemon zest",
  },

{
    id: 8,
    title: "Donut Pastry",
    price: 100,
    image: pastry11,
    category: "Choux",
    description:
      "Broice style dough slow-fried and glazed with out signatue wild honey and vanilla reduction.",
  },

{
    id: 9,
    title: "Mille-Feuille",
    price: 100,
    image: pastry13,
    category: "Puff",
    description:
      "A thousand layers of caramalized puff pastry alternating wiht rich creme mousseline.",
  },

  {
    id: 10,
    title: "Banana Pastry Slice",
    price: 400,
    image: pastry12,
    category: "SWEET SLICES",
    description:
      "Meet banana-infused sponge topped with caramalized fruit and toasted hazelnut praline",
  },

];

  // Logic to filter data
  const filteredData = activeCategory === 'All Pastries' 
    ? pastriesData 
    : pastriesData.filter((item) => item.category === activeCategory);

  return (
    <Layout>
        <div className="max-w-7xl mx-auto px-6 space-y-20">

{isModalOpen && <OrderModal onClose={() => setIsModalOpen(false)} />}


      {/* Morning Collection Banner Section */}
<section className="w-full mb-12">
  <div className="grid grid-cols-2 md:grid-cols-4 gap-0 w-full">
    <img src={pastry15} alt="Pastry 1" className="w-full h-64 object-cover" />
    <img src={pastry16} alt="Pastry 2" className="w-full h-64 object-cover" />
    <img src={pastry17} alt="Pastry 3" className="w-full h-64 object-cover" />
    <img src={pastry18} alt="Pastry 4" className="w-full h-64 object-cover" />
  </div>
</section>


      <header className="mb-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">The Morning Collection</h1>
        <p className="text-gray-600 max-w-xl">
          Explore our curated selection of handcrafted pastries, baked daily.
        </p>
      </header>

      {/* Category Filters */}
      <div className="flex gap-3 mb-12 flex-wrap">
        {['All Pastries', 'Flaky', 'Choco', 'Seasonal','Sweet Slices'].map((cat) => (
          <button 
            key={cat} 
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2 rounded-full border text-sm font-medium transition ${
              activeCategory === cat 
              ? 'bg-[#EE3D75] border-[#EE3D75] text-white' 
              : 'border-[#EE3D75] text-[#EE3D75] hover:bg-[#EE3D75] hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredData.map((item) => (
  <ProductCard
    key={item.id}
    id={item.id}
    title={item.title}
    price={item.price}
    image={item.image}
    description={item.description} 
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
  onClick={() => setIsModalOpen(true)} // Add this trigger
  className="w-full lg:w-auto bg-[#ED4F78] text-white px-10 py-4 rounded-lg font-semibold hover:bg-[#d63d65] transition shadow-md"
>
  Call us
</button>
    </div>
  </div>
</section>


</div>






    </Layout>
  );
};

export default Pastries;