import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout'; // Importing the layout that contains your Navbar/Footer

import abouthero from "../assets/abouthero.jpg";
import chef1 from "../assets/chef1.jpg";
import chef2 from "../assets/chef2.jpg";
import chef3 from "../assets/chef3.jpg";


// Reusable card for "What We Stand For"
const ValueCard = ({ icon, title, description }) => (
  <div className="bg-white p-8 rounded-3xl shadow-sm text-center border border-gray-100">
    <div className="w-16 h-16 bg-pink-50 text-pink-600 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{description}</p>
  </div>
);

// Reusable profile card for "Master Bakers"
const BakerCard = ({ image, name, role, description }) => (
  <div className="text-center">
    <div className="w-40 h-40 mx-auto mb-6 overflow-hidden rounded-full border-2 border-yellow-100">
      <img src={image} alt={name} className="w-full h-full object-cover" />
    </div>
    <h3 className="text-xl font-bold text-gray-900">{name}</h3>
    <p className="text-pink-400 font-medium mb-4">{role}</p>
    <p className="text-gray-600 text-sm leading-relaxed max-w-xs mx-auto">{description}</p>
  </div>
);

const AboutUs = () => {
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="min-h-screen bg-[#FFFDFB] font-dm-sans">

        {/* Keyframes for the zoom animation */}
          <style>{`
            @keyframes zoom {
              0%, 100% { transform: scale(1); }
              50% { transform: scale(1.08); }
            }
          `}</style>


        {/* Hero Section */}
          <section className="flex flex-col md:flex-row items-center gap-16 py-16">
            <div className="flex-1 space-y-6">
              <span className="text-pink-600 font-bold uppercase tracking-widest text-sm">Our Story</span>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">Crafting Sweet Memories Since 2010</h1>
              <p className="text-gray-600 text-lg leading-relaxed">
                What started as a small home kitchen experiment has blossomed into the city's most loved premium bakery. 
                At Sweet Delights, we believe that every cake tells a story and every pastry holds a piece of magic.
              </p>
            </div>
            {/* Image with animation applied */}
            <div className="flex-1 w-full h-80 md:h-96 rounded-3xl shadow-lg overflow-hidden">
              <img 
                src={abouthero} 
                alt="About Us" 
                className="w-full h-full object-cover animate-[zoom_6s_ease-in-out_infinite]" 
              />
            </div>
          </section>

        {/* Values Section */}
        <section className="bg-[#FDF6F0] py-20 my-8">
          <div className="max-w-7xl mx-auto px-6 text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">What We Stand For</h2>
          </div>
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
            <ValueCard icon="✨" title="Premium Ingredients" description="We source only the finest chocolates, freshest farm fruits, and purest vanilla to ensure every bite is bursting with authentic flavor." />
            <ValueCard icon="🛡️" title="Uncompromised Hygiene" description="Baked in a spotless, modern kitchen. We follow rigorous safety and sanitization standards because your health is our priority." />
            <ValueCard icon="❤️" title="Baked with Love" description="Our team of expert chefs pours their heart and soul into every recipe, ensuring each creation is as beautiful as it is delicious." />
          </div>
        </section>

        {/* Bakers Section */}
<section className="max-w-7xl mx-auto px-6 py-20">
  <h2 className="text-3xl font-bold text-gray-900 text-center mb-16">Meet Our Master Bakers</h2>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
    <BakerCard 
      image={chef1} 
      name="Chef Isabella" 
      role="Head Pastry Chef" 
      description="With 15 years of experience in French patisseries, Isabella leads our team with visionary flavor combinations." 
    />
    <BakerCard 
      image={chef2} 
      name="Rahul Sharma" 
      role="Master Chocolatier" 
      description="A perfectionist at heart, Rahul ensures every truffle and brownie has the perfect rich, fudgy texture." 
    />
    <BakerCard 
      image={chef3} 
      name="Mei Lin" 
      role="Lead Cake Decorator" 
      description="Mei brings cakes to life with her incredible piping skills and eye for stunning, modern aesthetic details." 
    />
  </div>
</section>

        {/* Call to Action */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="bg-[#EE3D75] rounded-3xl py-16 text-center text-white">
          <h2 className="text-4xl font-bold mb-6">Ready to taste the magic?</h2>
          <p className="mb-8 opacity-90">Explore our menu of handcrafted cakes and delightful pastries. Freshly baked happiness is just a click away.</p>
          
          {/* 3. Update the button to handle navigation */}
          <button 
            onClick={() => navigate('/')} 
            className="bg-white text-[#EE3D75] px-10 py-4 rounded-xl font-bold hover:bg-gray-100 transition"
          >
            Explore Menu & Order
          </button>
        </div>
      </section>
      </div>
      </div>
    </Layout>
  );
};

export default AboutUs;