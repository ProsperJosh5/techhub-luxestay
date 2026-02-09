import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
    MapPin,
    Wifi,
    Zap,
    Shield,
    Phone,
    Calendar,
    ChevronDown,
    Menu,
    X,
    Star,
    CheckCircle2
} from 'lucide-react';

// --- Types & Schemas (Simplified for single-file demo) ---
const PROPERTIES = [
    {
        id: 'lekki-penth',
        name: 'Lekki Penthouse',
        location: 'Lekki Phase 1, Lagos',
        price: 450000,
        image: 'https://images.unsplash.com/photo-1600607687940-47a04b629733?auto=format&fit=crop&q=80&w=1200',
        amenities: ['Wifi', '24/7 Power', 'Pool']
    },
    {
        id: 'maitama-suite',
        name: 'Maitama Suite',
        location: 'Maitama, Abuja',
        price: 380000,
        image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1200',
        amenities: ['Security', 'Wifi', 'Gym']
    },
    {
        id: 'vi-studio',
        name: 'Victoria Island Studio',
        location: 'VI, Lagos',
        price: 220000,
        image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200',
        amenities: ['24/7 Power', 'Parking', 'Wifi']
    }
];

// --- UI Components ---

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled
            ? 'bg-[#1A1A1A]/80 backdrop-blur-md py-4 border-b border-white/10' : 'bg-transparent py-6'}`}>
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 border border-[#C5A059] flex items-center justify-center">
                        <span className="text-[#C5A059] font-serif text-xl">L</span>
                    </div>
                    <span className="text-[#F9F9F9] font-serif tracking-widest text-lg hidden sm:block">LUXESTAY</span>
                </div>

                <div className="hidden md:flex items-center gap-8 text-[#F9F9F9] text-xs uppercase tracking-widest font-medium">
                    <a href="#" className="hover:text-[#C5A059] transition-colors">Residences</a>
                    <a href="#" className="hover:text-[#C5A059] transition-colors">The Standard</a>
                    <a href="#" className="hover:text-[#C5A059] transition-colors">Experience</a>
                    <button
                        className="px-6 py-2 border border-[#C5A059] text-[#C5A059] hover:bg-[#C5A059] hover:text-[#1A1A1A] transition-all duration-300">
                        Book Now
                    </button>
                </div>

                <button className="md:hidden text-[#F9F9F9]">
                    <Menu strokeWidth={1.5} />
                </button>
            </div>
        </nav>
    );
};

const PropertyCard = ({ property, index }) => {
    const formatter = new Intl.NumberFormat('en-NG', {
        style: 'currency',
        currency: 'NGN',
        maximumFractionDigits: 0,
    });

    return (
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{
            delay: index * 0.2, duration: 0.8, ease: [0.21, 0.45, 0.32, 0.9]
        }}
            className="group relative bg-[#1A1A1A] rounded-2xl overflow-hidden">
            <div className="relative h-[450px] overflow-hidden">
                <img src={property.image} alt={property.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-transparent to-transparent opacity-60" />
            </div>

            <div className="absolute bottom-0 p-8 w-full">
                <div className="flex items-center gap-2 text-[#C5A059] mb-3">
                    <MapPin size={14} strokeWidth={1.5} />
                    <span className="text-[10px] uppercase tracking-[0.3em] font-semibold">{property.location}</span>
                </div>
                <h3 className="text-2xl font-serif text-[#F9F9F9] mb-4">{property.name}</h3>

                <div className="flex gap-4 mb-6 opacity-60">
                    <Wifi size={18} strokeWidth={1.2} className="text-white" />
                    <Zap size={18} strokeWidth={1.2} className="text-white" />
                    <Shield size={18} strokeWidth={1.2} className="text-white" />
                </div>

                <div className="flex justify-between items-center border-t border-white/10 pt-6">
                    <p className="text-[#F9F9F9] font-light">
                        <span className="text-xl font-medium">{formatter.format(property.price)}</span>
                        <span className="text-sm opacity-50"> / night</span>
                    </p>
                    <button
                        className="text-[#C5A059] text-xs uppercase tracking-widest font-bold border-b border-[#C5A059]/0 hover:border-[#C5A059] transition-all pb-1">
                        Reserve
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

const BookingForm = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setIsSubmitted(true);
        }, 1500);
    };

    if (isSubmitted) {
        return (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                className="bg-white p-12 rounded-2xl text-center shadow-2xl">
                <div className="w-16 h-16 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={32} />
                </div>
                <h3 className="text-2xl font-serif text-[#1A1A1A] mb-2">Request Received</h3>
                <p className="text-gray-500 font-light">Our concierge will contact you within 15 minutes.</p>
                <button onClick={() => setIsSubmitted(false)}
                    className="mt-8 text-xs uppercase tracking-[0.2em] font-bold text-[#C5A059]"
                >
                    New Inquiry
                </button>
            </motion.div>
        );
    }

    return (
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-2xl">
            <h3 className="text-3xl font-serif text-[#1A1A1A] mb-8">Booking Inquiry</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Full Name</label>
                    <input required type="text"
                        className="w-full border-b border-gray-200 py-3 focus:border-[#C5A059] outline-none transition-colors font-light text-lg"
                        placeholder="Johnathan Doe" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Property</label>
                        <div className="relative">
                            <select
                                className="w-full border-b border-gray-200 py-3 focus:border-[#C5A059] outline-none transition-colors font-light text-lg appearance-none bg-transparent">
                                {PROPERTIES.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                            </select>
                            <ChevronDown className="absolute right-0 top-4 text-gray-400" size={16} />
                        </div>
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Phone Number</label>
                        <input required type="tel"
                            className="w-full border-b border-gray-200 py-3 focus:border-[#C5A059] outline-none transition-colors font-light text-lg"
                            placeholder="+234 ..." />
                    </div>
                </div>

                <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Desired Dates</label>
                    <div className="relative">
                        <input required type="text"
                            className="w-full border-b border-gray-200 py-3 focus:border-[#C5A059] outline-none transition-colors font-light text-lg"
                            placeholder="Select Date Range" />
                        <Calendar className="absolute right-0 top-4 text-gray-400" size={16} />
                    </div>
                </div>

                <button disabled={loading}
                    className="w-full bg-[#1A1A1A] text-white py-5 rounded-lg uppercase tracking-[0.3em] text-[10px] font-bold overflow-hidden relative group transition-all">
                    <span className="relative z-10">{loading ? 'Processing...' : 'Request Availability'}</span>
                    <div
                        className="absolute inset-0 bg-[#C5A059] translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                </button>
            </form>
        </div>
    );
};

// --- Main App Component ---

export default function App() {
    return (
        <div className="min-h-screen bg-[#F9F9F9] font-sans selection:bg-[#C5A059] selection:text-[#1A1A1A]">
            <Navbar />

            {/* Hero Section */}
            <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-[#1A1A1A]/40 z-10" />
                    <motion.img initial={{ scale: 1.2 }} animate={{ scale: 1 }} transition={{ duration: 15, ease: "linear" }}
                        src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=2000"
                        className="w-full h-full object-cover" alt="Luxury Lobby" />
                </div>

                <div className="relative z-20 text-center px-6 max-w-4xl">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{
                        duration: 1,
                        ease: "easeOut"
                    }}>
                        <h1 className="text-5xl md:text-8xl font-serif text-[#F9F9F9] leading-[1.1] mb-8">
                            Luxury Living, <br />
                            <span className="italic font-light">Redefined.</span>
                        </h1>
                        <p className="text-[#F9F9F9]/80 text-lg md:text-xl font-light tracking-wide mb-12 max-w-2xl mx-auto">
                            Curated short-let experiences in the heart of Lagos & Abuja's most prestigious districts.
                        </p>

                        <button className="group relative overflow-hidden px-12 py-5 bg-[#C5A059] border border-[#C5A059]">
                            <span className="relative z-10 text-[#1A1A1A] uppercase tracking-[0.4em] text-[11px] font-black">
                                Explore Residences
                            </span>
                            <div
                                className="absolute inset-0 bg-[#F9F9F9] translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 ease-in-out" />
                        </button>
                    </motion.div>
                </div>

                <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20">
                    <div className="w-[1px] h-12 bg-white/30 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-full bg-[#C5A059] animate-scroll-down" />
                    </div>
                </motion.div>
            </section>

            {/* Properties Grid */}
            <section className="py-32 px-6 max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <div className="max-w-xl">
                        <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                            className="text-[#C5A059] text-[10px] uppercase tracking-[0.5em] font-bold block mb-4">
                            The Residences
                        </motion.span>
                        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-5xl font-serif text-[#1A1A1A]">
                            Curated Masterpieces for the Discerning Guest
                        </motion.h2>
                    </div>
                    <div className="flex items-center gap-4 text-gray-400">
                        <span className="text-sm tracking-widest uppercase">Scroll to explore</span>
                        <div className="w-12 h-[1px] bg-gray-200" />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {PROPERTIES.map((prop, i) => (
                        <PropertyCard key={prop.id} property={prop} index={i} />
                    ))}
                </div>
            </section>

            {/* The Luxe Standard Section */}
            <section className="bg-[#1A1A1A] py-32 overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                        transition={{ duration: 1 }} className="relative">
                        <div className="aspect-[4/5] overflow-hidden rounded-2xl">
                            <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200"
                                alt="Interior" className="w-full h-full object-cover" />
                        </div>
                        <div className="absolute -bottom-10 -right-10 bg-[#C5A059] p-12 hidden md:block">
                            <Star className="text-[#1A1A1A] mb-4" size={32} />
                            <p className="text-[#1A1A1A] font-serif text-2xl">5-Star <br /> Excellence</p>
                        </div>
                    </motion.div>

                    <div className="space-y-12">
                        <div className="space-y-6">
                            <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
                                className="text-[#C5A059] text-[10px] uppercase tracking-[0.5em] font-bold block">
                                The Luxe Standard
                            </motion.span>
                            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                                className="text-4xl md:text-6xl font-serif text-[#F9F9F9] leading-tight">
                                Uncompromising <br /> Security. Curated Comfort.
                            </motion.h2>
                            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                                className="text-white/60 text-lg font-light leading-relaxed">
                                At LuxeStay, we believe hospitality is an art form. Every residence is
                                vetted through a 50-point checklist to ensure privacy, performance,
                                and peace of mind.
                            </motion.p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-white/10">
                            <div className="flex gap-4">
                                <Shield className="text-[#C5A059] shrink-0" strokeWidth={1.5} />
                                <div>
                                    <h4 className="text-white font-medium mb-1 uppercase tracking-widest text-xs">Security First
                                    </h4>
                                    <p className="text-white/40 text-sm font-light">Armed 24/7 patrol & smart access.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <Zap className="text-[#C5A059] shrink-0" strokeWidth={1.5} />
                                <div>
                                    <h4 className="text-white font-medium mb-1 uppercase tracking-widest text-xs">Always On</h4>
                                    <p className="text-white/40 text-sm font-light">Dual-redundant power systems.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Booking Form Section */}
            <section className="py-32 bg-[#F9F9F9] relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="max-w-3xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-serif text-[#1A1A1A] mb-6">Begin Your Stay</h2>
                            <p className="text-gray-500 font-light text-lg">Inquire about availability and receive a custom
                                itinerary from our concierge team.</p>
                        </div>
                        <BookingForm />
                    </div>
                </div>

                {/* Decorative elements */}
                <div
                    className="absolute top-0 right-0 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div
                    className="absolute bottom-0 left-0 w-96 h-96 bg-[#1A1A1A]/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
            </section>

            {/* Footer */}
            <footer className="bg-[#1A1A1A] border-t border-white/5 py-12 px-6">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 border border-[#C5A059] flex items-center justify-center">
                            <span className="text-[#C5A059] font-serif text-sm">L</span>
                        </div>
                        <span className="text-[#F9F9F9] font-serif tracking-widest text-xs">LUXESTAY</span>
                    </div>
                    <p className="text-white/40 text-[10px] uppercase tracking-widest">
                        © 2024 LuxeStay Hospitality Group. Lagos • Abuja
                    </p>
                    <div className="flex gap-6 text-white/60 text-xs uppercase tracking-widest font-bold">
                        <a href="#" className="hover:text-[#C5A059]">Instagram</a>
                        <a href="#" className="hover:text-[#C5A059]">LinkedIn</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}
