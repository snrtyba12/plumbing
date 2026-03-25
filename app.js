const { useState, useEffect, useRef } = React;
const { motion, AnimatePresence, useScroll, useTransform } = FramerMotion;
import { services, reviews, gallery, summaryTags } from './data.js';

const Icon = ({ name, className }) => {
    useEffect(() => {
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }, [name]);
    return <i data-lucide={name.toLowerCase()} className={className}></i>;
};

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenu, setMobileMenu] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = ['Services', 'About', 'Gallery', 'Reviews', 'Contact'];

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'glass-nav py-2' : 'bg-transparent py-6'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-lg transform rotate-3">
                        <Icon name="Wrench" className="text-navy w-7 h-7" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-white font-heading font-extrabold text-xl tracking-tighter leading-none">
                            TERRY'S
                        </span>
                        <span className="text-sky font-bold text-[10px] uppercase tracking-widest mt-0.5">
                            Plumbing Air & Energy
                        </span>
                    </div>
                </div>

                <div className="hidden lg:flex gap-8 items-center">
                    {navLinks.map(link => (
                        <a key={link} href={`#${link.toLowerCase()}`} className="text-white/80 hover:text-sky transition-colors font-semibold text-xs uppercase tracking-widest">{link}</a>
                    ))}
                    <div className="flex items-center gap-4 ml-4">
                        <a href="tel:+19418421024" className="text-white font-bold flex items-center gap-2 hover:text-sky transition-colors">
                            <Icon name="Phone" className="w-4 h-4 text-sky" />
                            941-842-1024
                        </a>
                        <a href="#contact" className="bg-success hover:bg-green-600 text-white px-6 py-2.5 rounded-full font-bold text-sm transition-all shadow-lg hover:-translate-y-0.5">
                            Book Service
                        </a>
                    </div>
                </div>

                <button onClick={() => setMobileMenu(!mobileMenu)} className="lg:hidden text-white p-2">
                    <Icon name={mobileMenu ? "X" : "Menu"} className="w-8 h-8" />
                </button>
            </div>

            <AnimatePresence>
                {mobileMenu && (
                    <motion.div 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="lg:hidden bg-navy absolute top-full left-0 w-full border-t border-white/10 shadow-2xl"
                    >
                        <div className="flex flex-col p-8 gap-6">
                            {navLinks.map(link => (
                                <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMobileMenu(false)} className="text-white text-xl font-bold uppercase tracking-widest">{link}</a>
                            ))}
                            <a href="tel:+19418421024" className="bg-success text-white p-5 rounded-xl font-bold flex justify-center items-center gap-3 text-lg">
                                <Icon name="Phone" className="w-6 h-6" /> +1 941-842-1024
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

const Hero = () => {
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 500], [0, 200]);

    return (
        <section id="home" className="relative h-screen flex items-center overflow-hidden bg-navy">
            <motion.div style={{ y }} className="absolute inset-0 z-0">
                <img 
                    src="https://r2-bucket.flowith.net/f/2f0a244fa0c9363c/terrys_technician_team_photo_index_0.jpeg" 
                    className="w-full h-full object-cover opacity-60 scale-110"
                    alt="Terry's Professional Team"
                />
            </motion.div>
            <div className="absolute inset-0 hero-gradient z-1"></div>
            
            <div className="container mx-auto px-6 relative z-10 pt-20">
                <motion.div 
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-4xl"
                >
                    <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-8 border border-white/20">
                        <div className="flex text-orange-400">
                            {[1, 2, 3, 4, 5].map(i => <Icon key={i} name="Star" className="w-4 h-4 fill-current" />)}
                        </div>
                        <span className="text-white text-sm font-bold">4.8 Rating (496 Google Reviews)</span>
                    </div>
                    
                    <h1 className="text-5xl md:text-8xl font-heading font-extrabold text-white mb-6 leading-[0.9] tracking-tighter">
                        TERRY'S <br/>
                        <span className="text-sky">PLUMBING</span> <br/>
                        <span className="text-white/90">AIR & ENERGY</span>
                    </h1>
                    
                    <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-2xl font-light leading-relaxed">
                        “Professionalism and customer service are unmatched.” Expert plumbing, HVAC, and electrical solutions for Southwest Florida.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-5">
                        <a href="tel:+19418421024" className="bg-success hover:bg-green-600 text-white px-10 py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 transition-all hover:scale-105 shadow-2xl shadow-green-900/40">
                            <Icon name="PhoneCall" className="w-6 h-6" />
                            CALL +1 941-842-1024
                        </a>
                        <a href="#contact" className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-10 py-5 rounded-2xl font-bold text-lg flex items-center justify-center transition-all hover:scale-105">
                            GET A FREE QUOTE
                        </a>
                    </div>
                </motion.div>
            </div>
            
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-float z-20">
                <Icon name="ChevronDown" className="text-white w-10 h-10 opacity-30" />
            </div>
        </section>
    );
};

const SectionHeading = ({ subtitle, title, light = false }) => (
    <div className="text-center mb-20">
        <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`text-sky font-black uppercase tracking-[0.3em] text-xs mb-4 block`}
        >
            {subtitle}
        </motion.span>
        <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className={`${light ? 'text-white' : 'text-navy'} font-heading text-4xl md:text-6xl font-extrabold tracking-tight`}
        >
            {title}
        </motion.h2>
        <div className="w-20 h-1.5 bg-sky mx-auto mt-6 rounded-full"></div>
    </div>
);

const Gallery = () => {
    const [selectedImg, setSelectedImg] = useState(null);

    return (
        <section id="gallery" className="py-32 bg-navy">
            <div className="container mx-auto px-6">
                <SectionHeading subtitle="OUR WORK" title="Fleet & Field Gallery" light />
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {gallery.map((item, idx) => (
                        <motion.div 
                            key={idx}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            onClick={() => setSelectedImg(item)}
                            className={`relative rounded-3xl overflow-hidden cursor-pointer group ${item.height || 'h-80 shadow-2xl'}`}
                        >
                            <img 
                                src={item.url} 
                                alt={item.caption} 
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                            />
                            <div className="absolute inset-0 bg-navy/80 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                                <p className="text-white font-bold text-lg mb-2 translate-y-4 group-hover:translate-y-0 transition-transform">{item.caption}</p>
                                <div className="w-10 h-1 bg-sky translate-y-4 group-hover:translate-y-0 transition-transform delay-75"></div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {selectedImg && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedImg(null)}
                        className="fixed inset-0 z-[100] lightbox-overlay flex items-center justify-center p-4 md:p-12"
                    >
                        <motion.div 
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            className="relative max-w-5xl w-full"
                            onClick={e => e.stopPropagation()}
                        >
                            <button 
                                onClick={() => setSelectedImg(null)}
                                className="absolute -top-12 right-0 text-white hover:text-sky transition-colors"
                            >
                                <Icon name="X" className="w-10 h-10" />
                            </button>
                            <img src={selectedImg.url} className="w-full rounded-2xl shadow-2xl" />
                            <div className="mt-4 text-center">
                                <h4 className="text-white font-bold text-xl">{selectedImg.caption}</h4>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

const Reviews = () => (
    <section id="reviews" className="py-32 bg-white">
        <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-12 gap-16 items-start">
                <div className="lg:col-span-4 sticky top-32">
                    <h2 className="text-navy font-heading text-5xl font-black mb-8 leading-tight">Unmatched <br/><span className="text-sky">Customer Trust</span></h2>
                    
                    <div className="flex items-center gap-6 mb-10">
                        <div className="text-7xl font-black text-navy tracking-tighter">4.8</div>
                        <div>
                            <div className="flex text-orange-400 mb-2">
                                {[1, 2, 3, 4, 5].map(i => <Icon key={i} name="Star" className="w-6 h-6 fill-current" />)}
                            </div>
                            <div className="text-slate-400 font-bold uppercase text-xs tracking-widest">496 Verified Reviews</div>
                        </div>
                    </div>
                    
                    <div className="space-y-6 mb-12">
                        {[
                            { label: "5 Star", percent: 92 },
                            { label: "4 Star", percent: 6 },
                            { label: "3 Star", percent: 2 }
                        ].map(bar => (
                            <div key={bar.label}>
                                <div className="flex justify-between text-sm mb-2 font-bold text-navy uppercase tracking-wider">
                                    <span>{bar.label}</span>
                                    <span>{bar.percent}%</span>
                                </div>
                                <div className="star-rating-bar">
                                    <motion.div 
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${bar.percent}%` }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1, ease: "easeOut" }}
                                        className="star-rating-fill"
                                    ></motion.div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="pt-8 border-t border-slate-100">
                        <p className="text-slate-500 font-medium mb-4 text-sm uppercase tracking-widest">Popular Mentions</p>
                        <div className="flex flex-wrap gap-2">
                            {summaryTags.map(tag => (
                                <span key={tag} className="review-tag bg-slate-50 text-navy font-bold px-4 py-2 rounded-full text-xs cursor-default border border-slate-100">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-8 grid md:grid-cols-2 gap-8">
                    {reviews.map((rev, idx) => (
                        <motion.div 
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-slate-50 p-10 rounded-[2.5rem] relative hover:bg-white hover:shadow-2xl transition-all duration-500 group border border-transparent hover:border-slate-100"
                        >
                            <div className="flex text-orange-400 mb-6">
                                {[...Array(rev.rating)].map((_, i) => <Icon key={i} name="Star" className="w-4 h-4 fill-current" />)}
                            </div>
                            <p className="text-slate-700 text-lg leading-relaxed mb-8 font-medium">"{rev.text}"</p>
                            <div className="flex justify-between items-center mt-auto">
                                <div className="flex flex-col">
                                    <span className="font-black text-navy uppercase tracking-wider">{rev.name}</span>
                                    <span className="text-slate-400 text-xs font-bold">{rev.date}</span>
                                </div>
                                <span className="bg-sky/10 text-sky text-[10px] px-3 py-1.2 rounded-full font-black tracking-widest uppercase">
                                    {rev.tag}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                    <div className="md:col-span-2 text-center pt-8">
                        <a href="#" className="inline-flex items-center gap-2 text-navy font-black border-b-4 border-sky hover:text-sky transition-all text-xl py-2">
                            VIEW ALL GOOGLE REVIEWS <Icon name="ExternalLink" className="w-5 h-5" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const Contact = () => (
    <section id="contact" className="py-32 bg-slate-50">
        <div className="container mx-auto px-6">
            <div className="bg-navy rounded-[3rem] overflow-hidden shadow-3xl grid lg:grid-cols-2">
                <div className="p-10 md:p-20 text-white">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-5xl font-heading font-black mb-10 leading-tight">Ready to Restore <br/>Your Comfort?</h2>
                        <form className="space-y-6">
                            <div className="grid sm:grid-cols-2 gap-6">
                                <input type="text" placeholder="Full Name" className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-5 outline-none focus:border-sky focus:bg-white/10 transition-all placeholder:text-white/30 font-bold" />
                                <input type="tel" placeholder="Phone Number" className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-5 outline-none focus:border-sky focus:bg-white/10 transition-all placeholder:text-white/30 font-bold" />
                            </div>
                            <input type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-5 outline-none focus:border-sky focus:bg-white/10 transition-all placeholder:text-white/30 font-bold" />
                            <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-5 outline-none focus:border-sky focus:bg-white/10 transition-all text-white/40 font-bold appearance-none">
                                <option>Select Service Needed</option>
                                <option>Plumbing Service</option>
                                <option>AC / HVAC Repair</option>
                                <option>Electrical Service</option>
                                <option>Water Heater</option>
                            </select>
                            <textarea rows="4" placeholder="Briefly describe your issue..." className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-5 outline-none focus:border-sky focus:bg-white/10 transition-all placeholder:text-white/30 font-bold"></textarea>
                            <button className="w-full bg-success hover:bg-green-600 text-white font-black py-6 rounded-2xl transition-all active:scale-95 shadow-2xl text-xl tracking-widest uppercase">
                                Send Request Now
                            </button>
                        </form>
                    </motion.div>
                </div>
                
                <div className="bg-white p-10 md:p-20 flex flex-col justify-between">
                    <div>
                        <h4 className="text-navy font-black uppercase text-sm tracking-[0.3em] mb-12">Visit or Call Us</h4>
                        <div className="space-y-10">
                            <a href="tel:+19418421024" className="flex items-center gap-6 group">
                                <div className="w-16 h-16 bg-navy rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                                    <Icon name="Phone" className="text-white w-8 h-8" />
                                </div>
                                <div>
                                    <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-1">Primary Support</p>
                                    <span className="text-3xl font-black text-navy">+1 941-842-1024</span>
                                </div>
                            </a>
                            <div className="flex items-center gap-6">
                                <div className="w-16 h-16 bg-sky rounded-2xl flex items-center justify-center shadow-xl">
                                    <Icon name="MapPin" className="text-white w-8 h-8" />
                                </div>
                                <div>
                                    <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-1">Service Area</p>
                                    <span className="text-xl font-bold text-navy">Southwest Florida (Sarasota & Surrounding)</span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-16 bg-slate-50 rounded-3xl p-8 border border-slate-100">
                            <div className="flex justify-between items-center mb-6">
                                <h5 className="text-navy font-black uppercase text-xs tracking-widest">Operating Hours</h5>
                                <span className="bg-success/20 text-success text-[10px] px-3 py-1 rounded-full font-black animate-pulse">OPEN NOW</span>
                            </div>
                            <div className="space-y-3 text-slate-600 font-bold">
                                <div className="flex justify-between border-b border-slate-200 pb-3">
                                    <span>Mon — Sun</span>
                                    <span className="text-navy">08:00 AM – 08:00 PM</span>
                                </div>
                                <p className="text-xs text-slate-400 italic pt-2">24/7 Emergency dispatch available for urgent calls.</p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 flex justify-between items-center">
                        <button className="flex items-center gap-2 text-slate-400 hover:text-navy transition-colors font-bold text-sm">
                            <Icon name="Edit3" className="w-4 h-4" /> Suggest an edit
                        </button>
                        <div className="flex gap-4">
                            {['Facebook', 'Instagram'].map(s => (
                                <a key={s} href="#" className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-navy hover:bg-sky hover:text-white transition-all">
                                    <Icon name={s} className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-20 rounded-[3rem] overflow-hidden h-[400px] shadow-2xl border-8 border-white relative">
                <div className="absolute inset-0 bg-slate-200 flex items-center justify-center">
                    <div className="text-center">
                        <Icon name="Map" className="w-16 h-16 text-navy/20 mx-auto mb-4" />
                        <p className="text-navy/40 font-black uppercase tracking-widest">Southwest Florida Interactive Map</p>
                        <p className="text-navy/30 text-xs">Sarasota • Bradenton • Venice • North Port</p>
                    </div>
                </div>
                {/* Simulated Google Map Overlay */}
                <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113043.99999999999!2d-82.5285!3d27.3364!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88c34015f6c8d7b3%3A0x6a0f7c234a70669!2sSarasota%2C%20FL!5e0!3m2!1sen!2sus!4v1711186000000!5m2!1sen!2sus" 
                    className="w-full h-full grayscale opacity-40 contrast-125 border-0" 
                    allowFullScreen="" 
                    loading="lazy"
                ></iframe>
            </div>
        </div>
    </section>
);

const App = () => {
    return (
        <div className="relative antialiased">
            <Navbar />
            <Hero />
            
            {/* About Section */}
            <section id="about" className="py-32 bg-white overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <motion.div 
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="absolute -top-10 -left-10 w-40 h-40 bg-sky/10 rounded-full blur-3xl"></div>
                            <img 
                                src="https://images.unsplash.com/photo-1595467793068-8027a6800113?auto=format&fit=crop&q=80&w=1000" 
                                className="rounded-[3rem] shadow-3xl relative z-10"
                                alt="Service team"
                            />
                            <div className="absolute -bottom-10 -right-10 bg-navy p-10 rounded-[2.5rem] text-white shadow-2xl z-20 hidden md:block">
                                <p className="text-4xl font-black mb-1">30+</p>
                                <p className="text-sky font-bold text-xs uppercase tracking-widest">Years of Trust</p>
                            </div>
                        </motion.div>
                        
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <SectionHeading subtitle="SINCE 1996" title="The Gold Standard in Home Care" />
                            <div className="mt-[-4rem]">
                                <p className="text-xl text-slate-600 leading-relaxed mb-8">
                                    Terry's Plumbing, Air & Energy is more than just a repair company. We are a team of dedicated professionals committed to providing the highest level of craftsmanship and customer service in Southwest Florida.
                                </p>
                                <div className="grid grid-cols-2 gap-6 mb-10">
                                    {[
                                        { label: "Licensed Experts", icon: "ShieldCheck" },
                                        { label: "24/7 Availability", icon: "Clock" },
                                        { label: "Upfront Pricing", icon: "DollarSign" },
                                        { label: "Clean Promise", icon: "Sparkles" }
                                    ].map(item => (
                                        <div key={item.label} className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center">
                                                <Icon name={item.icon} className="text-sky w-5 h-5" />
                                            </div>
                                            <span className="font-bold text-navy">{item.label}</span>
                                        </div>
                                    ))}
                                </div>
                                <a href="tel:+19418421024" className="inline-flex items-center gap-3 text-navy font-black text-lg group">
                                    Experience the difference <Icon name="ArrowRight" className="w-6 h-6 text-sky group-hover:translate-x-2 transition-transform" />
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Services Grid */}
            <section id="services" className="py-32 bg-slate-50">
                <div className="container mx-auto px-6">
                    <SectionHeading subtitle="OUR CAPABILITIES" title="Core Home Solutions" />
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((s, i) => (
                            <motion.div 
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="service-card bg-white p-12 rounded-[2.5rem] border border-slate-100 flex flex-col items-start"
                            >
                                <div className="w-20 h-20 bg-navy rounded-2xl flex items-center justify-center mb-10 shadow-xl">
                                    <Icon name={s.icon} className="text-white w-10 h-10" />
                                </div>
                                <h3 className="text-2xl font-black text-navy mb-4 uppercase tracking-tight">{s.title}</h3>
                                <p className="text-slate-500 font-medium leading-relaxed mb-8">{s.desc}</p>
                                <a href="#contact" className="mt-auto flex items-center gap-2 text-sky font-black uppercase text-xs tracking-widest hover:gap-4 transition-all">
                                    Learn More <Icon name="ChevronRight" className="w-4 h-4" />
                                </a>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <Gallery />
            <Reviews />
            <Contact />

            {/* Footer */}
            <footer className="bg-navy pt-32 pb-16">
                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-12 gap-16 mb-20 border-b border-white/10 pb-20">
                        <div className="md:col-span-5">
                            <div className="flex items-center gap-4 mb-10">
                                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-2xl">
                                    <Icon name="Wrench" className="text-navy w-8 h-8" />
                                </div>
                                <div>
                                    <span className="text-white font-heading font-black text-3xl tracking-tighter block leading-none">TERRY'S</span>
                                    <span className="text-sky font-bold text-xs uppercase tracking-[0.3em]">Plumbing Air & Energy</span>
                                </div>
                            </div>
                            <p className="text-white/50 text-xl font-light leading-relaxed mb-10">
                                Setting the standard for home services in Florida through decades of expert craftsmanship and unmatched integrity.
                            </p>
                            <div className="flex gap-6">
                                {['Facebook', 'Instagram', 'Twitter', 'Youtube'].map(s => (
                                    <a key={s} href="#" className="w-12 h-12 rounded-xl border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-sky hover:border-sky transition-all">
                                        <Icon name={s} className="w-5 h-5" />
                                    </a>
                                ))}
                            </div>
                        </div>
                        
                        <div className="md:col-span-3">
                            <h5 className="text-white font-black uppercase text-sm tracking-widest mb-10">Services</h5>
                            <ul className="space-y-4 text-white/60 font-bold">
                                {['Leak Detection', 'AC Maintenance', 'Furnace Repair', 'Panel Upgrades', 'Water Heaters'].map(item => (
                                    <li key={item}><a href="#" className="hover:text-sky transition-colors">{item}</a></li>
                                ))}
                            </ul>
                        </div>
                        
                        <div className="md:col-span-4">
                            <h5 className="text-white font-black uppercase text-sm tracking-widest mb-10">Join Our Newsletter</h5>
                            <p className="text-white/40 mb-6 font-medium">Get seasonal maintenance tips and exclusive discounts.</p>
                            <div className="flex gap-2">
                                <input type="email" placeholder="Email" className="bg-white/5 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-sky flex-1 text-white" />
                                <button className="bg-sky text-white px-6 rounded-xl font-bold">JOIN</button>
                            </div>
                        </div>
                    </div>
                    
                    <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-white/30 text-xs font-bold uppercase tracking-widest">
                        <p>© 2026 Terry’s Plumbing & Air Inc. All Rights Reserved.</p>
                        <div className="flex gap-8">
                            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                            <a href="#" className="hover:text-white transition-colors">Accessibility</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
