import React from 'react';
import { Shield, Lock, Code, Smartphone, Globe, Users, ArrowRight, CheckCircle, Star, TrendingUp } from 'lucide-react';
import VendorLogos from '../components/VendorLogos';
import HeroVectorImages from '../components/HeroVectorImages';
import WhatWeDoSection from '../components/WhatWeDoSection';

const Home = () => {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-dark-blue via-blue-900 to-security-green overflow-hidden">
        {/* Vector Background Elements */}
        <HeroVectorImages />
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-green-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
          <div className="absolute bottom-20 right-20 w-72 h-72 bg-yellow-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-6000"></div>
        </div>
        
        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-grid-16"></div>
        
        <div className="container mx-auto px-4 z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            {/* Left Side - Text Content */}
            <div className="flex-1 text-white animate-fade-in-up">
              {/* Animated Badge */}
              <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6 border border-white/20">
                <Shield className="w-4 h-4 mr-2 text-green-300" />
                <span className="text-sm font-medium">🔒 Trusted by 100+ Businesses Worldwide</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold mb-6 font-poppins leading-tight">
                <span className="block mb-2">Rooted in Trust.</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-green-300">
                  Rising with Technology.
                </span>
              </h1>
              <p className="text-lg md:text-xl mb-8 text-blue-100 max-w-lg leading-relaxed">
                Your trusted partner for comprehensive cybersecurity solutions and innovative technology development. 
                Protect your digital assets and accelerate your growth with our expert team.
              </p>
              
              {/* Enhanced CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-6 mb-12">
                <a 
                  href="/contact" 
                  className="group relative inline-flex items-center justify-center px-8 py-4 bg-white text-dark-blue font-bold rounded-full hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl"
                >
                  <Shield className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                  Get Free Consultation
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
            
            {/* Right Side - Hero Vector Image */}
            <div className="flex-1 flex justify-center lg:justify-end">
              <div className="relative">
                <img 
                  src="/herovector.png" 
                  alt="Cybersecurity and Technology Solutions" 
                  className="w-full max-w-lg h-auto object-contain animate-float"
                />
                {/* Floating glow effect behind image */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-green-400/20 rounded-full blur-3xl -z-10"></div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We combine expertise, innovation, and dedication to deliver exceptional results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-10 h-10 text-dark-blue" />
              </div>
              <h3 className="text-xl font-semibold text-dark-blue mb-2">Trusted Expertise</h3>
              <p className="text-gray-600">Years of experience in cybersecurity and technology development</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-10 h-10 text-security-green" />
              </div>
              <h3 className="text-xl font-semibold text-dark-blue mb-2">Growth Focused</h3>
              <p className="text-gray-600">Solutions designed to scale with your business needs</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-10 h-10 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-dark-blue mb-2">Client-Centric</h3>
              <p className="text-gray-600">Personalized service tailored to your unique requirements</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-10 h-10 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold text-dark-blue mb-2">Proven Results</h3>
              <p className="text-gray-600">Track record of successful projects and satisfied clients</p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Are Doing Section */}
      <WhatWeDoSection />

      {/* Services Overview */}
      <section className="py-20 bg-gradient-to-r from-blue-500 to-indigo-600 scroll-animate">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 scroll-animate">
            <h2 className="text-4xl font-bold text-white mb-4 font-poppins">Our Core Services</h2>
            <p className="text-xl text-blue-50 max-w-3xl mx-auto">
              We provide comprehensive solutions to protect your digital presence and accelerate your technology initiatives
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Personal Cyber Security */}
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 scroll-animate scroll-animate-delay-1">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-dark-blue" />
              </div>
              <h3 className="text-2xl font-bold text-dark-blue mb-4">Personal Cyber Security</h3>
              <p className="text-gray-600 mb-6">
                Comprehensive protection for your digital life including mobile security, network protection, and privacy solutions.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="w-4 h-4 text-security-green mr-2" />
                  Mobile & Home Security
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="w-4 h-4 text-security-green mr-2" />
                  Social Media Protection
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="w-4 h-4 text-security-green mr-2" />
                  Dark Web Monitoring
                </li>
              </ul>
              <a href="/services/personal-cyber-security" className="text-dark-blue font-semibold hover:text-security-green transition-colors duration-200 inline-flex items-center">
                Learn More
                <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </div>

            {/* Startup Tech Development */}
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 scroll-animate scroll-animate-delay-3">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Code className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-dark-blue mb-4">Startup Tech Development</h3>
              <p className="text-gray-600 mb-6">
                Custom technology solutions including web development, mobile apps, and digital transformation services.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="w-4 h-4 text-security-green mr-2" />
                  Web & Mobile Apps
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="w-4 h-4 text-security-green mr-2" />
                  E-commerce Solutions
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="w-4 h-4 text-security-green mr-2" />
                  API Integrations
                </li>
              </ul>
              <a href="/services/startup-tech-development" className="text-dark-blue font-semibold hover:text-security-green transition-colors duration-200 inline-flex items-center">
                Learn More
                <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white scroll-animate">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 scroll-animate">
            <h2 className="text-4xl font-bold text-dark-blue mb-4 font-poppins">Why Choose Us</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We combine expertise, innovation, and dedication to deliver exceptional results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center scroll-animate scroll-animate-delay-1">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-10 h-10 text-dark-blue" />
              </div>
              <h3 className="text-xl font-semibold text-dark-blue mb-2">Trusted Expertise</h3>
              <p className="text-gray-600">Years of experience in cybersecurity and technology development</p>
            </div>

            <div className="text-center scroll-animate scroll-animate-delay-2">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-10 h-10 text-security-green" />
              </div>
              <h3 className="text-xl font-semibold text-dark-blue mb-2">Growth Focused</h3>
              <p className="text-gray-600">Solutions designed to scale with your business needs</p>
            </div>

            <div className="text-center scroll-animate scroll-animate-delay-3">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-10 h-10 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-dark-blue mb-2">Client-Centric</h3>
              <p className="text-gray-600">Personalized service tailored to your unique requirements</p>
            </div>

            <div className="text-center scroll-animate scroll-animate-delay-4">
              <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-10 h-10 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold text-dark-blue mb-2">Proven Results</h3>
              <p className="text-gray-600">Track record of successful projects and satisfied clients</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50 scroll-animate">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 scroll-animate">
            <h2 className="text-4xl font-bold text-dark-blue mb-4 font-poppins">What Our Clients Say</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Trusted by businesses and individuals worldwide for our expertise and reliability
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 scroll-animate scroll-animate-delay-1">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                  <Star className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <div className="flex mb-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-500">Individual Client</p>
                </div>
              </div>
              <p className="text-gray-600 italic mb-4">
                "Ascend Root Solutions secured our personal digital life completely. Their mobile security scanning and dark web monitoring services gave us peace of mind. Highly recommended for anyone serious about online safety!"
              </p>
              <p className="text-sm text-gray-500">- Rajesh Kumar</p>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 scroll-animate scroll-animate-delay-2">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <div className="flex mb-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-500">Founder, E-commerce Business</p>
                </div>
              </div>
              <p className="text-gray-600 italic mb-4">
                "They built our entire e-commerce platform from scratch. Fast, secure, and exactly what we needed. Their startup tech development services helped us launch 3 months ahead of schedule!"
              </p>
              <p className="text-sm text-gray-500">- Priya Sharma</p>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 scroll-animate scroll-animate-delay-3">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
                <div className="flex-1">
                  <div className="flex mb-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-500">Small Business Owner</p>
                </div>
              </div>
              <p className="text-gray-600 italic mb-4">
                "The personal cyber security package is amazing! From password management to VPN setup, they protected our family's digital presence. Their ransomware protection saved us from a potential disaster."
              </p>
              <p className="text-sm text-gray-500">- Amit Patel</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-400 to-emerald-600 scroll-animate">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Left Content */}
            <div className="lg:w-1/2 text-center lg:text-left scroll-animate-left">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto lg:mx-0 mb-8">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-4xl font-bold text-white mb-6 font-poppins">
                Ready to Secure Your Digital Future?
              </h2>
              <p className="text-xl text-green-50 mb-8">
                Get in touch with our experts today for a free consultation and discover how we can help protect and grow your business.
              </p>
              <a href="/contact" className="bg-white text-green-600 px-8 py-4 rounded-full font-semibold hover:bg-green-50 transition-all duration-300 transform hover:scale-105 inline-flex items-center">
                Get Free Consultation
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </div>

            {/* Right Image */}
            <div className="lg:w-1/2 scroll-animate-right">
              <div className="relative">
                <img 
                  src="/vector_3.png" 
                  alt="Cybersecurity and Technology Solutions" 
                  className="w-full h-auto object-contain animate-float"
                />
                {/* Floating glow effect behind image */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-green-400/20 rounded-full blur-3xl -z-10"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
