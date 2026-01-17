
import React, { useState, useMemo, useEffect } from 'react';
import { Service, Category, CartItem } from './types';
import { SERVICES, OWNER_WHATSAPP, OWNER_EMAIL } from './constants';
import Logo from './components/Logo';
import ServiceCard from './components/ServiceCard';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [eventDate, setEventDate] = useState('');

  const filteredServices = useMemo(() => {
    if (activeCategory === 'All') return SERVICES;
    return SERVICES.filter(s => s.category === activeCategory);
  }, [activeCategory]);

  const handleAddToCart = (service: Service) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === service.id);
      if (existing) {
        return prev.filter(item => item.id !== service.id);
      }
      return [...prev, { ...service, quantity: 1 }];
    });
  };

  const totalPriceRange = useMemo(() => {
    // This is a symbolic total since we don't have hard prices, only ranges.
    return cart.length;
  }, [cart]);

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert("Please add services to your cart before booking.");
      return;
    }

    const serviceListText = cart.map(item => `- ${item.name} (${item.category})`).join('\n');
    const messageBody = `
🌟 *New Event Booking Request* 🌟
-------------------------------
*Client Details:*
Name: ${customerName}
Phone: ${customerPhone}
Email: ${customerEmail}
Date: ${eventDate}

*Requested Services:*
${serviceListText}
-------------------------------
*Message from Nannilam Aashar Web Portal*
    `;

    // 1. Send to WhatsApp
    const encodedMsg = encodeURIComponent(messageBody);
    window.open(`https://wa.me/${OWNER_WHATSAPP}?text=${encodedMsg}`, '_blank');

    // 2. Send Email (via mailto)
    const subject = encodeURIComponent(`New Event Booking: ${customerName}`);
    const body = encodeURIComponent(messageBody);
    window.location.href = `mailto:${OWNER_EMAIL}?cc=${customerEmail}&subject=${subject}&body=${body}`;

    alert("Your booking request has been initiated! WhatsApp and Email drafts have been prepared.");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Logo />
            
            <div className="hidden md:flex space-x-8 items-center">
              <a href="#services" className="text-slate-600 hover:text-amber-700 font-medium">Services</a>
              <a href="#about" className="text-slate-600 hover:text-amber-700 font-medium">About</a>
              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-slate-600 hover:text-amber-700 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {cart.length > 0 && (
                  <span className="absolute top-0 right-0 bg-amber-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-white">
                    {cart.length}
                  </span>
                )}
              </button>
            </div>

            {/* Mobile Cart Toggle */}
            <button 
              onClick={() => setIsCartOpen(true)}
              className="md:hidden relative p-2 text-slate-600"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 bg-amber-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {cart.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[80vh] overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2000" 
          className="absolute inset-0 w-full h-full object-cover" 
          alt="Luxury Wedding" 
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-7xl font-serif text-white mb-6 leading-tight drop-shadow-lg">
              Crafting Your <span className="text-amber-400">Perfect Moment</span>
            </h1>
            <p className="text-xl text-slate-200 mb-10 max-w-2xl mx-auto drop-shadow-md">
              From majestic Kathakali entries to world-class catering, we bring the royal touch to your celebrations.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href="#services" className="bg-amber-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-amber-700 transition-all transform hover:scale-105 shadow-xl">
                Explore Services
              </a>
              <button onClick={() => setIsCartOpen(true)} className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all">
                Plan Your Event
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main id="services" className="max-w-7xl mx-auto px-4 py-20">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="text-4xl font-serif font-bold text-slate-900 mb-4 tracking-tight">Catalog of Excellence</h2>
            <p className="text-slate-600">Select from our wide range of premium services to build your customized event package.</p>
          </div>
          
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 overflow-x-auto pb-2 max-w-full">
            <button 
              onClick={() => setActiveCategory('All')}
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                activeCategory === 'All' ? 'bg-amber-600 text-white' : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
              }`}
            >
              All Services
            </button>
            {Object.values(Category).map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                  activeCategory === cat ? 'bg-amber-600 text-white' : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredServices.map(service => (
            <ServiceCard 
              key={service.id} 
              service={service} 
              onAddToCart={handleAddToCart}
              isInCart={cart.some(c => c.id === service.id)}
            />
          ))}
        </div>
      </main>

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[100] overflow-hidden">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" onClick={() => setIsCartOpen(false)} />
          <div className="absolute inset-y-0 right-0 max-w-full flex">
            <div className="w-screen max-w-md pointer-events-auto">
              <div className="h-full flex flex-col bg-white shadow-2xl">
                <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-amber-50">
                  <h2 className="text-2xl font-serif font-bold text-slate-800">Your Event Plan</h2>
                  <button onClick={() => setIsCartOpen(false)} className="text-slate-400 hover:text-slate-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6">
                  {cart.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center text-slate-500">
                      <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                      </div>
                      <p className="text-lg font-medium">Your planner is empty</p>
                      <p className="text-sm">Start adding some magic to your event!</p>
                      <button 
                        onClick={() => setIsCartOpen(false)}
                        className="mt-6 text-amber-600 font-bold underline"
                      >
                        Browse Services
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <div className="space-y-4">
                        {cart.map(item => (
                          <div key={item.id} className="flex gap-4 p-3 bg-slate-50 rounded-xl">
                            <img src={item.image} className="w-16 h-16 rounded-lg object-cover" alt={item.name} />
                            <div className="flex-1">
                              <h4 className="font-bold text-slate-800 leading-tight">{item.name}</h4>
                              <p className="text-[10px] text-amber-600 font-bold uppercase mt-1">{item.category}</p>
                            </div>
                            <button 
                              onClick={() => handleAddToCart(item)}
                              className="text-slate-400 hover:text-red-500"
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        ))}
                      </div>

                      <div className="pt-6 border-t border-slate-200">
                        <h3 className="text-xl font-serif font-bold text-slate-800 mb-6">Booking Details</h3>
                        <form onSubmit={handleBooking} className="space-y-4">
                          <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Full Name</label>
                            <input 
                              required
                              type="text" 
                              value={customerName}
                              onChange={(e) => setCustomerName(e.target.value)}
                              className="w-full px-4 py-3 bg-slate-100 border-none rounded-xl focus:ring-2 focus:ring-amber-500 transition-all outline-none"
                              placeholder="Your Name"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Phone</label>
                              <input 
                                required
                                type="tel" 
                                value={customerPhone}
                                onChange={(e) => setCustomerPhone(e.target.value)}
                                className="w-full px-4 py-3 bg-slate-100 border-none rounded-xl focus:ring-2 focus:ring-amber-500 transition-all outline-none"
                                placeholder="91XXXXXXXX"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Event Date</label>
                              <input 
                                required
                                type="date" 
                                value={eventDate}
                                onChange={(e) => setEventDate(e.target.value)}
                                className="w-full px-4 py-3 bg-slate-100 border-none rounded-xl focus:ring-2 focus:ring-amber-500 transition-all outline-none"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Email</label>
                            <input 
                              required
                              type="email" 
                              value={customerEmail}
                              onChange={(e) => setCustomerEmail(e.target.value)}
                              className="w-full px-4 py-3 bg-slate-100 border-none rounded-xl focus:ring-2 focus:ring-amber-500 transition-all outline-none"
                              placeholder="client@example.com"
                            />
                          </div>
                          
                          <div className="pt-4 space-y-3">
                            <button 
                              type="submit"
                              className="w-full py-4 bg-amber-600 text-white font-bold rounded-xl shadow-lg shadow-amber-200 hover:bg-amber-700 transition-all"
                            >
                              Request Quote & Book Now
                            </button>
                            <p className="text-[10px] text-center text-slate-400">
                              By clicking, you will be directed to WhatsApp and Email to confirm your booking with us.
                            </p>
                          </div>
                        </form>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer id="about" className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="40" height="40" rx="20" fill="#F59E0B"/>
                <path d="M20 8L24.5 17.5H15.5L20 8Z" fill="black"/>
              </svg>
              <h3 className="text-3xl font-serif font-bold text-amber-500">Nannilam Aashar</h3>
            </div>
            <p className="text-slate-400 max-w-sm mb-6">
              Providing end-to-end event management services across Sivakasi, Kerala, and beyond. We specialize in making your big day unforgettable through traditional elegance and modern luxury.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-white/10 rounded-lg hover:bg-amber-500 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-lg hover:bg-amber-500 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.332 3.608 1.308.975.975 1.245 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.332 2.633-1.308 3.608-.975.975-2.242 1.245-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.332-3.608-1.308-.975-.975-1.245-2.242-1.308-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.332-2.633 1.308-3.608.975-.975 2.242-1.245 3.608-1.308 1.266-.058 1.646-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-xl font-serif font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-amber-500 transition-colors">Bridal Services</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Event Catering</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Entertainment Teams</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Decor Collections</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-serif font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li className="flex gap-2">
                <svg className="w-5 h-5 text-amber-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                Main Branch: Sivakasi, Tamil Nadu
              </li>
              <li className="flex gap-2">
                <svg className="w-5 h-5 text-amber-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                {OWNER_EMAIL}
              </li>
              <li className="flex gap-2">
                <svg className="w-5 h-5 text-amber-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>
                +{OWNER_WHATSAPP}
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-white/10 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} Nannilam Aashar Event Management. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
