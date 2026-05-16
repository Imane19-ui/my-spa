import './App.css';
import Hero from './components/Hero';
import About from './components/About';
import Feature from './components/Feature';
import Relaxation from './components/Relaxation';

import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] font-serif selection:bg-spa-green selection:text-white">
      
      {/* --- SECTION 1: HERO (الجزء الفوقاني مع الصورة) --- */}
      <section className="relative h-screen bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80')" }}>
        {/* الظلمة اللي فوق التصويرة باش تبان الكتبه بيضا */}
        <div className="absolute inset-0 bg-black/40"></div>
        
        {/* Navbar */}
        <nav className="relative flex justify-between items-center p-8 text-white z-10">
          <div className="text-2xl font-light tracking-widest uppercase">Refresh Spa</div>
          <div className="hidden md:flex space-x-10 text-[10px] uppercase tracking-[0.3em] font-medium">
            <a href="#" className="hover:opacity-70 transition">About</a>
            <a href="#" className="hover:opacity-70 transition">Services</a>
            <a href="#" className="hover:opacity-70 transition">Team</a>
            <a href="#" className="hover:opacity-70 transition">Blog</a>
            <a href="#" className="hover:opacity-70 transition">Contact</a>
          </div>
          <div className="flex items-center space-x-6">
             <a href="#" className="text-[10px] uppercase tracking-widest hover:opacity-70">Login</a>
             <button className="border border-white/50 px-6 py-2 text-[10px] uppercase tracking-widest hover:bg-white hover:text-black transition duration-500">Get Started</button>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative flex flex-col items-center justify-center h-[calc(100vh-100px)] text-center text-white z-10 px-4">
          <h1 className="text-7xl md:text-[9rem] font-light mb-6 tracking-tight">Refresh Spa</h1>
          <p className="text-lg md:text-xl tracking-[0.4em] uppercase font-light opacity-90">Discover the Art of Pure Relaxation</p>
          <button className="mt-12 bg-[#C2B280]/90 hover:bg-[#C2B280] text-black px-12 py-4 text-[10px] uppercase tracking-[0.2em] transition duration-500 rounded-sm shadow-xl">
            Make a Reservation
          </button>
        </div>
      </section>

      {/* --- SECTION 2: WELCOME (الجزء الأخضر الزيتوني) --- */}
      <section className="bg-spa-green text-white py-32 px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-light mb-10 tracking-wide">Welcome to Refresh Spa</h2>
          <p className="text-lg md:text-xl leading-relaxed opacity-80 mb-12 font-light max-w-2xl mx-auto">
            A brief, welcoming introduction that conveys the spa's mission and values. Proin 
            commodo accumsan neque, eu venenatis purus placerat id. Mauris nec justo 
            metus. Mauris quis augue erat. Nulla urna dolor, faucibus non orci ut.
          </p>
          <button className="border border-white/40 px-10 py-4 hover:bg-white hover:text-spa-green transition duration-500 uppercase text-[10px] tracking-[0.3em]">
            Make a Reservation
          </button>
        </div>
      </section>

      {/* --- SECTION 3: LUXURY SPA (الجزء الأبيض مع الصورة) --- */}
      <section className="py-32 px-8 max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        <div className="overflow-hidden shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
            alt="Interior Spa" 
            className="w-full h-[600px] object-cover hover:scale-105 transition duration-700" 
          />
        </div>
        <div className="space-y-8">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight text-gray-900">Luxury Spa in Seattle</h2>
          <p className="text-gray-500 text-lg leading-relaxed font-light">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla. 
          </p>
          <p className="text-gray-500 text-lg leading-relaxed font-light">
             In hac habitasse platea dictumst. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>
      </section>

      {/* --- SECTION 4: FOOTER/SIGNATURE --- */}
      <footer className="bg-spa-green text-white py-16 text-center border-t border-white/10">
        <h2 className="text-2xl font-light tracking-[0.5em] uppercase">Our Signature Services</h2>
      </footer>

    </div>
  );
}

export default App;