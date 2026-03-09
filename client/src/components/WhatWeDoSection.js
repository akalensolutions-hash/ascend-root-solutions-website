import React from 'react';
import { Shield, Code, Lock, Users, ArrowRight } from 'lucide-react';

const WhatWeDoSection = () => {
  return (
    <section className="py-20 bg-white scroll-animate">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Image on Left */}
          <div className="lg:w-1/2 scroll-animate-left">
            <div className="relative">
              <img 
                src="/whatwearedoing.png" 
                alt="Our Services" 
                className="rounded-xl shadow-2xl w-full h-auto max-w-2xl mx-auto"
              />
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-blue-100 rounded-full -z-10 opacity-50"></div>
            </div>
          </div>

          {/* Text Content on Right */}
          <div className="lg:w-1/2 scroll-animate-right">
            <h2 className="text-4xl font-bold text-dark-blue mb-6 font-poppins">What We Are Doing</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We are at the forefront of cybersecurity and technology innovation, delivering comprehensive solutions that protect and empower businesses in the digital age.
            </p>
            
            <div className="space-y-6 mb-10">
              <div className="flex items-start space-x-4 scroll-animate scroll-animate-delay-1">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                  <Shield className="w-6 h-6 text-dark-blue" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-dark-blue mb-2">Advanced Security Solutions</h3>
                  <p className="text-gray-600">Protecting your digital assets with cutting-edge security measures and protocols.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 scroll-animate scroll-animate-delay-2">
                <div className="flex-shrink-0 w-12 h-12 bg-green-50 rounded-full flex items-center justify-center">
                  <Code className="w-6 h-6 text-dark-blue" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-dark-blue mb-2">Custom Development</h3>
                  <p className="text-gray-600">Building tailored software solutions that grow with your business.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 scroll-animate scroll-animate-delay-3">
                <div className="flex-shrink-0 w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-dark-blue" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-dark-blue mb-2">Expert Team</h3>
                  <p className="text-gray-600">Dedicated professionals with deep expertise in cybersecurity and technology.</p>
                </div>
              </div>
            </div>

            <button className="group inline-flex items-center px-8 py-3 bg-dark-blue text-white font-medium rounded-full hover:bg-opacity-90 transition-all duration-300 transform hover:-translate-y-1 scroll-animate scroll-animate-delay-4">
              About More
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatWeDoSection;
