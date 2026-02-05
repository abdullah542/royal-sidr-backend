import { useState } from 'react'
import { 
  Phone, Mail, MapPin, Star, Shield, Award, Truck, 
  ChevronDown, ChevronUp, ShoppingCart, MessageCircle,
  Heart, Check, Clock, Users, Leaf, Droplets
} from 'lucide-react'
import './index.css'

// Header Component
function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">RS</span>
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-bold text-amber-800">Royal Sidr</h1>
              <p className="text-xs text-amber-600">Pure Honey</p>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-700 hover:text-amber-600 transition-colors">Home</a>
            <a href="#products" className="text-gray-700 hover:text-amber-600 transition-colors">Shop</a>
            <a href="#about" className="text-gray-700 hover:text-amber-600 transition-colors">About</a>
            <a href="#benefits" className="text-gray-700 hover:text-amber-600 transition-colors">Benefits</a>
            <a href="#contact" className="text-gray-700 hover:text-amber-600 transition-colors">Contact</a>
          </nav>
          
          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <a href="#products" className="flex items-center space-x-2 px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors">
              <Phone size={16} />
              <span>Buy in Pakistan</span>
            </a>
            <a href="#export" className="flex items-center space-x-2 px-4 py-2 border-2 border-amber-500 text-amber-600 rounded-lg hover:bg-amber-50 transition-colors">
              <MessageCircle size={16} />
              <span>Export / Wholesale</span>
            </a>
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`h-0.5 w-full bg-gray-700 transition-transform ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`h-0.5 w-full bg-gray-700 ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`h-0.5 w-full bg-gray-700 transition-transform ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-3">
              <a href="#home" className="text-gray-700 hover:text-amber-600">Home</a>
              <a href="#products" className="text-gray-700 hover:text-amber-600">Shop</a>
              <a href="#about" className="text-gray-700 hover:text-amber-600">About</a>
              <a href="#benefits" className="text-gray-700 hover:text-amber-600">Benefits</a>
              <a href="#contact" className="text-gray-700 hover:text-amber-600">Contact</a>
              <a href="#products" className="px-4 py-2 bg-amber-500 text-white rounded-lg text-center">Buy Now</a>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

// Hero Section
function HeroSection() {
  return (
    <section id="home" className="pt-20 md:pt-24 min-h-screen flex items-center bg-gradient-to-br from-amber-50 via-white to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <div className="inline-flex items-center px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-sm font-medium mb-6">
              <Award size={16} className="mr-2" />
              100% Pure & Authentic Sidr Honey
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Experience the <span className="text-amber-600">Royal Taste</span> of Pure Sidr Honey
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8">
              Harvested from the pristine valleys of Pakistan, our 100% pure Beri (Sidr) honey brings you nature's finest gift with unmatched quality and authentic taste.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a href="#products" className="px-8 py-4 bg-amber-500 text-white rounded-xl font-semibold hover:bg-amber-600 transition-all transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2">
                <ShoppingCart size={20} />
                <span>Shop Now</span>
              </a>
              <a href="#about" className="px-8 py-4 border-2 border-amber-500 text-amber-600 rounded-xl font-semibold hover:bg-amber-50 transition-colors flex items-center justify-center space-x-2">
                <span>Learn More</span>
              </a>
            </div>
            <div className="flex items-center justify-center md:justify-start space-x-8 mt-10">
              <div className="text-center">
                <p className="text-3xl font-bold text-amber-600">10K+</p>
                <p className="text-sm text-gray-500">Happy Customers</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-amber-600">100%</p>
                <p className="text-sm text-gray-500">Pure & Natural</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-amber-600">4.9</p>
                <p className="text-sm text-gray-500">Star Rating</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="w-full h-96 md:h-[500px] bg-gradient-to-br from-amber-200 to-amber-400 rounded-3xl flex items-center justify-center overflow-hidden shadow-2xl">
              <div className="text-center p-8">
                <div className="w-48 h-48 mx-auto bg-amber-500/30 rounded-full flex items-center justify-center mb-4">
                  <Droplets size={80} className="text-amber-700" />
                </div>
                <p className="text-amber-800 font-semibold text-xl">Premium Sidr Honey</p>
                <p className="text-amber-700">From Pakistan's Finest Valleys</p>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg">
              <div className="flex items-center space-x-2">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-8 h-8 bg-amber-200 rounded-full border-2 border-white"></div>
                  ))}
                </div>
                <div>
                  <div className="flex text-amber-400">
                    {[1,2,3,4,5].map(i => <Star key={i} size={12} fill="currentColor" />)}
                  </div>
                  <p className="text-xs text-gray-500">500+ Reviews</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Trust Badges Section
function TrustBadges() {
  const badges = [
    { icon: Shield, title: "100% Authentic", desc: "Lab Tested & Certified" },
    { icon: Truck, title: "Free Shipping", desc: "On orders over PKR 2,000" },
    { icon: Award, title: "Premium Quality", desc: "Sourced from best valleys" },
    { icon: Clock, title: "Fresh Harvest", desc: "2024 Season Collection" },
  ]
  
  return (
    <section className="py-12 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {badges.map((badge, index) => (
            <div key={index} className="flex items-center space-x-4 p-4">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                <badge.icon className="text-amber-600" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{badge.title}</h3>
                <p className="text-sm text-gray-500">{badge.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Featured Products Section
function FeaturedProducts() {
  const products = [
    { name: "Premium Sidr Honey 500g", price: "PKR 4,500", originalPrice: "PKR 5,500", rating: 4.9, reviews: 128, bestseller: true },
    { name: "Royal Sidr Honey 1kg", price: "PKR 8,500", originalPrice: "PKR 10,000", rating: 4.8, reviews: 95, bestseller: false },
    { name: "Organic Sidr Honey 250g", price: "PKR 2,500", originalPrice: "PKR 3,000", rating: 4.9, reviews: 67, bestseller: false },
    { name: "Gift Set Collection", price: "PKR 12,000", originalPrice: "PKR 15,000", rating: 5.0, reviews: 42, bestseller: true },
  ]
  
  return (
    <section id="products" className="py-20 bg-gradient-to-b from-white to-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Premium Collection</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our range of 100% pure Sidr honey, carefully harvested and packaged to preserve its natural goodness.
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-xl transition-shadow">
              <div className="relative h-48 bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center">
                {product.bestseller && (
                  <div className="absolute top-3 left-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                    Bestseller
                  </div>
                )}
                <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow hover:bg-red-50 transition-colors">
                  <Heart size={16} className="text-gray-400 hover:text-red-500" />
                </button>
                <Droplets size={64} className="text-amber-500" />
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                <div className="flex items-center space-x-1 mb-3">
                  <div className="flex text-amber-400">
                    {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                  </div>
                  <span className="text-sm text-gray-500">({product.reviews})</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-lg font-bold text-amber-600">{product.price}</span>
                    <span className="text-sm text-gray-400 line-through ml-2">{product.originalPrice}</span>
                  </div>
                </div>
                <button className="w-full mt-4 py-2 bg-amber-500 text-white rounded-lg font-medium hover:bg-amber-600 transition-colors flex items-center justify-center space-x-2">
                  <ShoppingCart size={16} />
                  <span>Add to Cart</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Origin Story Section
function OriginStory() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="w-full h-96 bg-gradient-to-br from-green-100 to-amber-100 rounded-3xl flex items-center justify-center">
              <div className="text-center">
                <Leaf size={80} className="mx-auto text-green-600 mb-4" />
                <p className="text-green-800 font-semibold">From Nature's Heart</p>
                <p className="text-green-600">Pakistan's Pristine Valleys</p>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 bg-amber-500 text-white p-4 rounded-xl">
              <p className="text-2xl font-bold">25+</p>
              <p className="text-sm">Years of Excellence</p>
            </div>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our Story: From Hive to Home
            </h2>
            <p className="text-gray-600 mb-6">
              Royal Sidr Honey is born from a passion for purity and a commitment to quality. Our journey began in the lush valleys of Pakistan, where the ancient Sidr trees have flourished for centuries.
            </p>
            <p className="text-gray-600 mb-6">
              We work directly with local beekeepers who have inherited the art of honey harvesting from their ancestors. Each jar of our honey represents generations of knowledge and a deep respect for nature.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-amber-50 p-4 rounded-xl">
                <Users className="text-amber-600 mb-2" size={24} />
                <h4 className="font-semibold text-gray-900">Local Beekeepers</h4>
                <p className="text-sm text-gray-500">Supporting 50+ families</p>
              </div>
              <div className="bg-green-50 p-4 rounded-xl">
                <Leaf className="text-green-600 mb-2" size={24} />
                <h4 className="font-semibold text-gray-900">Sustainable</h4>
                <p className="text-sm text-gray-500">Eco-friendly practices</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Health Benefits Section
function HealthBenefits() {
  const benefits = [
    { title: "Boosts Immunity", desc: "Rich in antioxidants and antibacterial properties", icon: Shield },
    { title: "Natural Energy", desc: "Provides sustained energy without sugar crashes", icon: Droplets },
    { title: "Digestive Health", desc: "Supports healthy gut bacteria and digestion", icon: Heart },
    { title: "Wound Healing", desc: "Traditional remedy for cuts and burns", icon: Award },
    { title: "Respiratory Relief", desc: "Soothes coughs and throat irritation", icon: Leaf },
    { title: "Skin Care", desc: "Natural moisturizer and anti-aging properties", icon: Star },
  ]
  
  return (
    <section id="benefits" className="py-20 bg-gradient-to-b from-amber-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Health Benefits of Sidr Honey</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Sidr honey is renowned worldwide for its exceptional medicinal properties and health benefits.
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mb-4">
                <benefit.icon className="text-amber-600" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Testimonials Section
function Testimonials() {
  const testimonials = [
    { name: "Ahmed Khan", location: "Lahore", text: "The best Sidr honey I've ever tasted! Authentic and pure. My whole family loves it.", rating: 5 },
    { name: "Sarah Ali", location: "Karachi", text: "I've been using Royal Sidr honey for my health routine. The quality is exceptional!", rating: 5 },
    { name: "Muhammad Usman", location: "Islamabad", text: "Fast delivery and excellent packaging. The honey is absolutely delicious and pure.", rating: 5 },
  ]
  
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
          <p className="text-lg text-gray-600">Join thousands of satisfied customers across Pakistan</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-amber-50 p-6 rounded-2xl">
              <div className="flex text-amber-400 mb-4">
                {[1,2,3,4,5].map(i => <Star key={i} size={20} fill="currentColor" />)}
              </div>
              <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-amber-200 rounded-full flex items-center justify-center">
                  <span className="text-amber-700 font-semibold">{testimonial.name[0]}</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Guarantee Section
function GuaranteeSection() {
  return (
    <section className="py-20 bg-gradient-to-r from-amber-500 to-amber-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Our 100% Satisfaction Guarantee</h2>
            <p className="text-amber-100 text-lg mb-6">
              We're so confident in the quality of our Sidr honey that we offer a complete money-back guarantee. If you're not satisfied, we'll refund your purchase - no questions asked.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Check className="text-amber-200" size={24} />
                <span>30-Day Money Back Guarantee</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="text-amber-200" size={24} />
                <span>Lab Tested for Purity</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="text-amber-200" size={24} />
                <span>Free Shipping on Orders Over PKR 2,000</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="text-amber-200" size={24} />
                <span>Secure Payment Options</span>
              </div>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="w-64 h-64 bg-white/20 rounded-full flex items-center justify-center">
              <div className="text-center">
                <Shield size={80} className="mx-auto mb-4" />
                <p className="text-2xl font-bold">100%</p>
                <p>Guaranteed Pure</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// FAQ Section
function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0)
  
  const faqs = [
    { q: "What makes Sidr honey different from regular honey?", a: "Sidr honey comes from bees that feed exclusively on the nectar of Sidr (Ziziphus) trees. This gives it unique therapeutic properties, a distinctive taste, and higher levels of antioxidants compared to regular honey." },
    { q: "How can I verify the authenticity of your Sidr honey?", a: "Each jar comes with a lab certificate. You can also perform simple tests at home - pure Sidr honey crystallizes slowly and has a distinctive rich aroma." },
    { q: "What is your return policy?", a: "We offer a 30-day money-back guarantee. If you're not satisfied with your purchase, contact us for a full refund." },
    { q: "Do you ship internationally?", a: "Yes! We ship to many countries worldwide. Contact us for export and wholesale inquiries." },
    { q: "How should I store Sidr honey?", a: "Store in a cool, dry place away from direct sunlight. Sidr honey doesn't require refrigeration and has a long shelf life." },
  ]
  
  return (
    <section className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-gray-600">Find answers to common questions about our Sidr honey</p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-gray-200 rounded-xl overflow-hidden">
              <button
                className="w-full px-6 py-4 text-left flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              >
                <span className="font-semibold text-gray-900">{faq.q}</span>
                {openIndex === index ? <ChevronUp className="text-amber-600" /> : <ChevronDown className="text-gray-400" />}
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 bg-white">
                  <p className="text-gray-600">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Final CTA Section
function FinalCTA() {
  return (
    <section className="py-20 bg-gradient-to-b from-amber-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          Ready to Experience Pure Sidr Honey?
        </h2>
        <p className="text-lg text-gray-600 mb-8">
          Join thousands of satisfied customers and discover the authentic taste of Royal Sidr Honey. Order now and get free shipping on your first order!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#products" className="px-8 py-4 bg-amber-500 text-white rounded-xl font-semibold hover:bg-amber-600 transition-all transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2">
            <ShoppingCart size={20} />
            <span>Shop Now - Free Shipping</span>
          </a>
          <a href="https://wa.me/923180539694" target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-green-500 text-white rounded-xl font-semibold hover:bg-green-600 transition-colors flex items-center justify-center space-x-2">
            <MessageCircle size={20} />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
        <p className="mt-6 text-sm text-gray-500">
          Use code <span className="font-bold text-amber-600">WELCOME20</span> for 20% off your first order!
        </p>
      </div>
    </section>
  )
}

// Footer Component
function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">RS</span>
              </div>
              <div>
                <h3 className="font-bold">Royal Sidr</h3>
                <p className="text-xs text-gray-400">Pure Honey</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Premium quality Sidr honey sourced directly from Pakistan's pristine valleys.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#products" className="hover:text-amber-400 transition-colors">Shop</a></li>
              <li><a href="#about" className="hover:text-amber-400 transition-colors">About Us</a></li>
              <li><a href="#benefits" className="hover:text-amber-400 transition-colors">Health Benefits</a></li>
              <li><a href="#contact" className="hover:text-amber-400 transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Policies</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-amber-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Refund Policy</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center space-x-2">
                <Phone size={16} className="text-amber-400" />
                <span>+92-318-0539694</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={16} className="text-amber-400" />
                <span>royalsidrh@gmail.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin size={16} className="text-amber-400" />
                <span>Pakistan</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2024 Royal Sidr Honey. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

// WhatsApp Floating Button
function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/923180539694"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-colors z-50 animate-pulse"
    >
      <MessageCircle size={28} className="text-white" />
    </a>
  )
}

// Main App Component
function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <TrustBadges />
      <FeaturedProducts />
      <OriginStory />
      <HealthBenefits />
      <Testimonials />
      <GuaranteeSection />
      <FAQSection />
      <FinalCTA />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default App
