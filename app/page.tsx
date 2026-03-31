'use client'

import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { Phone, Mail, MapPin, Star, CheckCircle, ArrowRight, Zap, Droplets, ShieldCheck, Award, Users, Clock, Menu, X, Sun, Moon, Sparkles as SparklesIcon, MessageCircle } from 'lucide-react'
import { useRef, useState, useEffect, useMemo } from 'react'
import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sparkles, Float } from '@react-three/drei'

const Scene = () => {
  const ref = useRef<any>(null)
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.mouse.y * 0.1
      ref.current.rotation.y = state.mouse.x * 0.1
    }
  })

  const shapes = useMemo(() => Array.from({ length: 15 }).map(() => ({
    position: [
      (Math.random() - 0.5) * 20,
      (Math.random() - 0.5) * 15,
      (Math.random() - 0.5) * 10
    ] as [number, number, number],
    rotation: [Math.random() * Math.PI, Math.random() * Math.PI, 0] as [number, number, number],
    scale: Math.random() * 0.5 + 0.5
  })), [])

  return (
    <group ref={ref}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <Sparkles count={100} scale={[20, 20, 10]} size={2} speed={0.5} opacity={0.5} color="#22d3ee" />
      {shapes.map((shape, i) => (
        <Float key={i} speed={2} rotationIntensity={2} floatIntensity={2}>
          <mesh position={shape.position} rotation={shape.rotation} scale={shape.scale}>
            <icosahedronGeometry args={[0.8, 1]} />
            <meshStandardMaterial color="#bae6fd" wireframe transparent opacity={0.3} />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

const HomePage = () => {
  const targetRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"]
  })

  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isDark, setIsDark] = useState(true)
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false)
    setTimeout(() => {
      const element = document.getElementById(id)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }, 100)
  }

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8])

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  return (
    <div className={`min-h-screen overflow-x-hidden transition-colors duration-300 ${isDark ? 'bg-slate-950' : 'bg-white'}`}>
      {/* 3D Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <Scene />
        </Canvas>
      </div>

      {/* Navigation Bar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || isMenuOpen ? (isDark ? 'bg-slate-900/90 backdrop-blur-md shadow-md py-4' : 'bg-white/90 backdrop-blur-md shadow-md py-4') : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg transform rotate-3 hover:rotate-0 transition-all duration-300">
              <Droplets className="text-white w-6 h-6" />
            </div>
            <div className={`flex flex-col leading-none ${isScrolled || isMenuOpen ? (isDark ? 'text-white' : 'text-gray-800') : 'text-white'}`}>
              <span className="font-bold text-xl tracking-tight">Comfort</span>
              <span className={`text-xs font-bold tracking-widest uppercase ${isScrolled || isMenuOpen ? (isDark ? 'text-cyan-400' : 'text-cyan-600') : 'text-cyan-200'}`}>Tank Cleaning</span>
            </div>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 items-center">
            {['Home', 'About', 'Services', 'Contact'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`font-medium hover:text-cyan-400 transition-colors ${isScrolled ? (isDark ? 'text-gray-300' : 'text-gray-700') : 'text-white'}`}
              >
                {item}
              </button>
            ))}
            <button 
              onClick={() => setIsDark(!isDark)}
              className={`p-2 rounded-full transition-colors ${isScrolled ? (isDark ? 'text-yellow-400 hover:bg-slate-800' : 'text-slate-700 hover:bg-gray-100') : 'text-white hover:bg-white/10'}`}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-4 md:hidden">
            <button 
              onClick={() => setIsDark(!isDark)}
              className={`p-2 rounded-full ${isScrolled || isMenuOpen ? (isDark ? 'text-yellow-400' : 'text-slate-700') : 'text-white'}`}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button 
              className={`p-2 text-2xl ${isScrolled || isMenuOpen ? (isDark ? 'text-white' : 'text-gray-800') : 'text-white'}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className={`md:hidden absolute top-full left-0 w-full shadow-lg border-t ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}
            >
              <div className="flex flex-col p-6 gap-4">
                {['Home', 'About', 'Services', 'Contact'].map((item) => (
                  <button 
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className={`text-left font-medium py-2 ${isDark ? 'text-gray-300' : 'text-gray-800'}`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" ref={targetRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-transparent">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('/images/hero-bg.jpg')] bg-cover bg-center opacity-20"></div>
        </div>
        
        <motion.div 
          className="relative z-10 text-center text-white px-6 max-w-6xl mx-auto"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          <motion.div
            variants={fadeInUp}
            className="inline-flex items-center gap-2 bg-cyan-500/20 border border-cyan-400/30 text-cyan-300 text-sm font-semibold px-4 py-2 rounded-full mb-6"
          >
            <Droplets className="w-4 h-4" /> #1 Water Tank Cleaning Service in Qadian
          </motion.div>

          <motion.h1 
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
            variants={fadeInUp}
          >
            Clean Water Tanks,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300">
              Healthy Family
            </span>
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto leading-relaxed"
            variants={fadeInUp}
          >
            Professional water tank cleaning with mechanized dewatering, high-pressure jet cleaning, and anti-bacterial treatment. Serving Qadian and surrounding areas.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            variants={fadeInUp}
          >
            <motion.button 
              onClick={() => setIsContactModalOpen(true)}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold rounded-full text-lg hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] border border-transparent hover:border-white/50 transition-all duration-300 flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Phone className="w-5 h-5" /> Book Cleaning Now
            </motion.button>
            <motion.button 
              className="px-8 py-4 border-2 border-white/20 backdrop-blur-sm text-white font-bold rounded-full text-lg hover:bg-white/10 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.3)] transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('services')}
            >
              Our Process
            </motion.button>
          </motion.div>

          {/* Stats Row */}
          <motion.div
            variants={fadeInUp}
            className="mt-16 grid grid-cols-3 gap-6 max-w-2xl mx-auto"
          >
            {[
              { value: "500+", label: "Tanks Cleaned" },
              { value: "10+", label: "Years Experience" },
              { value: "100%", label: "Satisfaction" },
            ].map((stat, i) => (
              <div key={i} className="text-center bg-white/10 backdrop-blur-sm rounded-2xl py-4 px-2 border border-white/20">
                <div className="text-3xl font-bold text-cyan-300">{stat.value}</div>
                <div className="text-sm text-gray-300 mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Floating Contact Cards */}
        <motion.div 
          className="absolute top-10 right-10 bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-white hidden lg:block"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <div className="flex items-center gap-3 mb-2">
            <FaPhoneAlt className="text-cyan-300" />
            <span className="font-semibold">Call Now</span>
          </div>
          <p className="text-lg font-bold">+91 7888745047</p>
        </motion.div>

        <motion.div 
          className="absolute bottom-10 left-10 bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-white hidden lg:block"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <div className="flex items-center gap-3 mb-2">
            <FaWhatsapp className="text-green-400" />
            <span className="font-semibold">WhatsApp</span>
          </div>
          <p className="text-lg font-bold">+91 9041290507</p>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className={`py-20 scroll-mt-20 transition-colors duration-300 ${isDark ? 'bg-gradient-to-br from-slate-900 to-slate-800' : 'bg-gradient-to-br from-gray-50 to-blue-50'}`}>
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-800'}`}>
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Comfort Tank Cleaning</span>
            </h2>
            <p className={`text-xl max-w-3xl mx-auto ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              A trusted family business serving Qadian and surrounding areas for over 10 years with professional water tank cleaning and sanitization services.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className={`text-3xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-800'}`}>Why Choose Comfort Tank Cleaning?</h3>
              <div className="space-y-6">
                {[
                  { icon: CheckCircle, title: "Licensed & Insured", desc: "Fully licensed professionals with comprehensive insurance coverage" },
                  { icon: Users, title: "Experienced Team", desc: "Over 10 years of expertise in water tank cleaning and sanitization" },
                  { icon: Award, title: "Quality Guarantee", desc: "100% satisfaction guarantee — we re-clean for free if you're not happy" },
                  { icon: Clock, title: "24/7 Support", desc: "Round-the-clock customer support and emergency cleaning services" }
                ].map((item, index) => (
                  <motion.div 
                    key={index}
                    className="flex items-start gap-4"
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                  >
                    <div className="p-3 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full">
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className={`text-xl font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>{item.title}</h4>
                      <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="relative bg-gradient-to-br from-blue-600 to-cyan-600 rounded-3xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">Why Tank Cleaning Matters</h3>
                <p className="text-lg leading-relaxed mb-6">
                  Unclean water tanks are a hidden danger. Sludge, algae, bacteria, and sediment build up over time — contaminating your drinking water and causing diseases like typhoid, cholera, and gastroenteritis. Regular professional cleaning is essential for your family's health.
                </p>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-3xl font-bold text-yellow-300">6mo</div>
                    <div className="text-sm">Recommended Frequency</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-yellow-300">99%</div>
                    <div className="text-sm">Bacteria Eliminated</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-yellow-300">24/7</div>
                    <div className="text-sm">Support</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Detailed Services Section */}
      <section id="services" className={`py-20 scroll-mt-20 transition-colors duration-300 ${isDark ? 'bg-slate-950' : 'bg-white'}`}>
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-800'}`}>
              Our Tank Cleaning <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Services</span>
            </h2>
            <p className={`text-xl max-w-3xl mx-auto ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              We offer complete water tank cleaning solutions for all tank types — overhead, underground, RCC, HDPE, and steel tanks.
            </p>
          </motion.div>

          <div className="space-y-24">
            {[
              {
                id: "overhead-tank",
                title: "Overhead Water Tank Cleaning",
                description: "We professionally clean rooftop and overhead tanks of all sizes. Our team uses high-pressure jet machines to remove dirt, algae, and sludge. After cleaning, the tank is disinfected with food-grade anti-bacterial spray to ensure safe, pure water for your family.",
                features: ["High-Pressure Jet Cleaning", "Sludge & Sediment Removal", "Anti-Bacterial Disinfection", "Tank Inspection Report"],
                image: "/images/tank1.jpg",
                icon: Droplets,
                reverse: false
              },
              {
                id: "underground-tank",
                title: "Underground Sump Tank Cleaning",
                description: "Underground sumps and sump tanks collect heavy sediment, rust, and bacteria over time. We use mechanized dewatering pumps to drain your tank completely, then scrub and jet-clean all walls, floors, and corners before applying a sanitizing treatment.",
                features: ["Mechanized Dewatering", "Complete Sludge Extraction", "Wall & Floor Scrubbing", "Post-Clean Sanitization"],
                image: "/images/tank2.jpg",
                icon: Zap,
                reverse: true
              },
              {
                id: "disinfection",
                title: "Anti-Bacterial Treatment & Disinfection",
                description: "After every cleaning, we apply a certified food-grade anti-bacterial and anti-algae solution to all interior surfaces. This kills 99.9% of bacteria, prevents algae regrowth, and keeps your water safe for 6 months. Safe for drinking water — no harmful chemicals.",
                features: ["Food-Grade Chemicals Only", "99.9% Bacteria Elimination", "Algae Prevention Coating", "Certificate Provided"],
                image: "/images/tank3.jpg",
                icon: ShieldCheck,
                reverse: false
              },
              {
                id: "inspection",
                title: "Tank Inspection & Water Quality Check",
                description: "Not sure when your tank was last cleaned? We offer a free visual inspection and water quality check. Our team inspects for cracks, leaks, sediment buildup, and contamination — and gives you a full report with recommended action. Transparency is our promise.",
                features: ["Free Visual Inspection", "Sediment & Algae Check", "Crack & Leak Detection", "Written Report Provided"],
                 image: "/images/tank4.jpg",
                icon: Award,
                reverse: true
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                id={service.id}
                className={`flex flex-col lg:flex-row gap-12 items-center ${service.reverse ? 'lg:flex-row-reverse' : ''}`}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                viewport={{ once: true }}
              >
                <div className="flex-1 w-full">
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-[400px] object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-6 left-6 text-white">
                      <div className="p-3 bg-white/20 backdrop-blur-md rounded-full w-fit mb-4">
                        <service.icon className="w-8 h-8" />
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex-1 space-y-6">
                  <h3 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>{service.title}</h3>
                  <p className={`text-lg leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{service.description}</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className={`font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Cleaning Process Section */}
      <section className={`py-20 transition-colors duration-300 ${isDark ? 'bg-slate-900' : 'bg-blue-50'}`}>
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-800'}`}>
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Cleaning Process</span>
            </h2>
            <p className={`text-xl max-w-3xl mx-auto ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              A systematic 6-step process that guarantees a thoroughly clean and bacteria-free tank every time.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Inspection", desc: "Our team arrives and inspects the tank for size, type, buildup level, and any structural issues." },
              { step: "02", title: "Dewatering", desc: "We use motorized pumps to completely drain all water from your tank safely and efficiently." },
              { step: "03", title: "Sludge Removal", desc: "All sediment, sludge, and debris at the bottom and corners are manually and mechanically removed." },
              { step: "04", title: "Jet Cleaning", desc: "High-pressure water jets are used to scrub every wall, corner, and surface of the tank interior." },
              { step: "05", title: "Disinfection", desc: "Food-grade anti-bacterial and anti-algae solution is applied to all surfaces and left to work." },
              { step: "06", title: "Refill & Report", desc: "Tank is refilled and a completion report is handed to you with the next recommended cleaning date." },
            ].map((item, index) => (
              <motion.div
                key={index}
                className={`relative p-6 rounded-2xl border ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100 shadow-md'}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="text-5xl font-black text-cyan-500/20 absolute top-4 right-6">{item.step}</div>
                <div className="w-12 h-12 mb-4 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {item.step}
                </div>
                <h3 className={`text-xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-800'}`}>{item.title}</h3>
                <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className={`py-20 transition-colors duration-300 ${isDark ? 'bg-slate-900' : 'bg-white'}`}>
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-800'}`}>
              Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Comfort Tank Cleaning</span>
            </h2>
            <p className={`text-xl max-w-3xl mx-auto ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              We combine experience, proper equipment, and care to deliver the cleanest tanks in the region.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                icon: Award, 
                title: "Certified Professionals", 
                desc: "Licensed and trained experts with years of tank cleaning experience"
              },
              { 
                icon: CheckCircle, 
                title: "Quality Guarantee", 
                desc: "100% satisfaction guarantee — free re-clean if you're not satisfied"
              },
              { 
                icon: Users, 
                title: "Customer Focused", 
                desc: "Flexible scheduling, no mess left behind, always on time"
              },
              { 
                icon: Clock, 
                title: "24/7 Support", 
                desc: "Round-the-clock support and emergency tank cleaning available"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                className={`text-center p-6 rounded-2xl transition-all duration-300 border border-transparent ${isDark ? 'bg-slate-800 hover:bg-slate-700 hover:border-slate-600' : 'bg-gray-50 hover:bg-white hover:shadow-xl hover:border-gray-100'}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full flex items-center justify-center text-white shadow-lg">
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className={`text-xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-800'}`}>{item.title}</h3>
                <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 to-blue-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/cubes-pattern.png')] opacity-10"></div>
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">What Our Clients Say</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Don't just take our word for it. Here's what our satisfied customers have to say about our tank cleaning services.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Jagtar Singh",
                role: "Homeowner, Qadian",
                content: "The water tank cleaning service was exceptional. The team was professional, punctual, and left everything spotless. Our water quality improved immediately!",
                rating: 5
              },
              {
                name: "Mubarak Khan",
                role: "Property Manager",
                content: "We use Comfort Tank Cleaning for all our properties. Their thorough cleaning process and anti-bacterial treatment gives us complete peace of mind.",
                rating: 5
              },
              {
                name: "Aisha Verma",
                role: "Restaurant Owner",
                content: "Outstanding service! They cleaned our underground sump tank completely — removed years of sludge. The report they provided was very professional.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                viewport={{ once: true }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-200 mb-6 italic">"{testimonial.content}"</p>
                <div>
                  <h4 className="text-lg font-bold">{testimonial.name}</h4>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Area Map Section */}
      <section className={`py-20 transition-colors duration-300 ${isDark ? 'bg-slate-950' : 'bg-gray-50'}`}>
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-800'}`}>Service Area</h2>
            <p className={`text-xl max-w-3xl mx-auto ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              We serve Qadian (143516) and a 15km radius surrounding it. Check the map below to see our coverage area.
            </p>
          </motion.div>

          <motion.div 
            className="relative w-full h-[500px] rounded-3xl overflow-hidden shadow-2xl border-4 border-gray-100"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
             <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d54427.72828566346!2d75.3662563!3d31.8208365!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a5a6d6a6a6a6d%3A0x6a6a6a6a6a6a6a6a!2sQadian%2C%20Punjab!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg z-10">
              <p className="font-bold text-gray-800 flex items-center gap-2">
                <MapPin className="text-red-500 w-5 h-5" /> Qadian + 15km Radius
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white pt-20 pb-10 scroll-mt-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Droplets className="text-white w-6 h-6" />
                </div>
                <div className="flex flex-col leading-none text-white">
                  <span className="font-bold text-xl tracking-tight">Comfort</span>
                  <span className="text-xs font-bold tracking-widest uppercase text-cyan-400">Tank Cleaning</span>
                </div>
              </div>
              <p className="text-gray-400 mb-6">
                Your trusted partner for professional water tank cleaning. Making water cleaner, safer, and healthier for your family.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4">
                {['Home', 'About', 'Services', 'Contact'].map((item) => (
                  <li key={item}>
                    <button onClick={() => scrollToSection(item.toLowerCase())} className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 flex items-center gap-2">
                      <ArrowRight className="w-4 h-4" /> {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Our Services</h4>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-cyan-400" /> Overhead Tank Cleaning</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-cyan-400" /> Underground Sump Cleaning</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-cyan-400" /> Anti-Bacterial Treatment</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-cyan-400" /> Tank Inspection</li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Contact Info</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-cyan-400 shrink-0" />
                  <span className="text-gray-400">Qadian, Punjab (15km Radius)</span>
                </li>
                <li className="flex items-center gap-4">
                  <Phone className="w-6 h-6 text-cyan-400 shrink-0" />
                  <div className="flex flex-col">
                    <a href="tel:+917888745047" className="text-gray-400 hover:text-white">+91 7888745047</a>
                    <a href="tel:+919041290507" className="text-gray-400 hover:text-white">+91 9041290507</a>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <Mail className="w-6 h-6 text-cyan-400 shrink-0" />
                  <a href="mailto:fa3208581@gmail.com" className="text-gray-400 hover:text-white">fa3208581@gmail.com</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-500">
            <p>&copy; {new Date().getFullYear()} Comfort Tank Cleaning, Qadian. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Floating Action Button */}
      <motion.button
        drag
        dragMomentum={false}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsContactModalOpen(true)}
        className="fixed bottom-8 right-8 z-40 w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full shadow-2xl flex items-center justify-center cursor-pointer hover:shadow-cyan-500/50 hover:scale-110 transition-all duration-300 border border-white/20 hover:border-white"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
      >
        <span className="absolute top-0 right-0 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500"></span>
        </span>
        <MessageCircle className="w-8 h-8 text-white" />
      </motion.button>

      {/* Contact Modal */}
      <AnimatePresence>
        {isContactModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
            onClick={() => setIsContactModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className={`relative w-full max-w-md p-8 rounded-3xl shadow-2xl overflow-hidden ${isDark ? 'bg-slate-900 text-white border border-slate-800' : 'bg-white text-gray-900'}`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500" />
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-emerald-500/20 rounded-full blur-3xl" />

              <button
                onClick={() => setIsContactModalOpen(false)}
                className={`absolute top-4 right-4 p-2 rounded-full transition-colors ${isDark ? 'hover:bg-slate-800 text-gray-400' : 'hover:bg-gray-100 text-gray-500'}`}
              >
                <X className="w-6 h-6" />
              </button>

              <div className="text-center mb-8 relative">
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl flex items-center justify-center shadow-lg transform rotate-3 group-hover:rotate-0 transition-all duration-300">
                  <Droplets className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-3xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-600">Book a Cleaning</h3>
                <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>We're just a call away!</p>
              </div>

              <div className="space-y-4 relative">
                <a href="tel:+917888745047" className={`flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 group border border-transparent hover:border-blue-500 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] ${isDark ? 'bg-slate-800 hover:bg-slate-800' : 'bg-gray-50 hover:bg-white'}`}>
                  <div className={`p-3 rounded-full ${isDark ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-100 text-blue-600'} group-hover:scale-110 transition-transform`}>
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Primary Contact</p>
                    <p className="font-bold text-xl">+91 7888745047</p>
                  </div>
                </a>

                <a href="tel:+919041290507" className={`flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 group border border-transparent hover:border-green-500 hover:shadow-[0_0_20px_rgba(34,197,94,0.2)] ${isDark ? 'bg-slate-800 hover:bg-slate-800' : 'bg-gray-50 hover:bg-white'}`}>
                  <div className={`p-3 rounded-full ${isDark ? 'bg-green-900/30 text-green-400' : 'bg-green-100 text-green-600'} group-hover:scale-110 transition-transform`}>
                    <FaWhatsapp className="w-6 h-6" />
                  </div>
                  <div>
                    <p className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>WhatsApp / Secondary</p>
                    <p className="font-bold text-xl">+91 9041290507</p>
                  </div>
                </a>

                <a href="mailto:fa3208581@gmail.com" className={`flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 group border border-transparent hover:border-cyan-500 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)] ${isDark ? 'bg-slate-800 hover:bg-slate-800' : 'bg-gray-50 hover:bg-white'}`}>
                  <div className={`p-3 rounded-full ${isDark ? 'bg-cyan-900/30 text-cyan-400' : 'bg-cyan-100 text-cyan-600'} group-hover:scale-110 transition-transform`}>
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Email Address</p>
                    <p className="font-bold text-lg break-all">fa3208581@gmail.com</p>
                  </div>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default HomePage