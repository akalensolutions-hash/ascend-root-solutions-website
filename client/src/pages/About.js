import React from 'react';
import { Shield, Users, Target, Award, Globe, Heart, ArrowRight, CheckCircle } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-dark-blue to-security-green">
        <div className="container mx-auto px-4">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 font-poppins animate-fade-in-up">
              About Ascend Root Solutions
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              We are your trusted partner in cybersecurity and technology innovation, 
              committed to protecting your digital assets and accelerating your growth.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-dark-blue mb-6 font-poppins">Our Story</h2>
              <p className="text-lg text-gray-600 mb-6">
                Ascend Root Solutions was founded with a clear mission: to provide comprehensive cybersecurity 
                and technology solutions that empower individuals and businesses to thrive in the digital age.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Our name reflects our core philosophy - we help you <strong>ascend</strong> to new heights while 
                staying <strong>rooted</strong> in trust, security, and reliability. We combine cutting-edge 
                technology with proven expertise to deliver solutions that not only protect but also propel your business forward.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                With years of experience in cybersecurity, web development, and digital transformation, 
                we've helped countless clients secure their digital presence and achieve their technology goals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="/contact" className="bg-dark-blue text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors duration-300 inline-flex items-center justify-center">
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5" />
                </a>
                <a href="/services/personal-cyber-security" className="border-2 border-dark-blue text-dark-blue px-8 py-3 rounded-full font-semibold hover:bg-dark-blue hover:text-white transition-colors duration-300">
                  Our Services
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-100 to-green-100 rounded-2xl p-8">
                <Shield className="w-32 h-32 text-dark-blue mx-auto mb-6" />
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-dark-blue mb-4">Rooted in Trust</h3>
                  <p className="text-gray-600">Rising with Technology 🌱</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-dark-blue" />
              </div>
              <h3 className="text-2xl font-bold text-dark-blue mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide world-class cybersecurity and technology solutions that protect digital assets, 
                enable business growth, and create a safer digital environment for everyone. We strive to 
                make advanced security accessible and affordable for businesses of all sizes.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <Globe className="w-8 h-8 text-security-green" />
              </div>
              <h3 className="text-2xl font-bold text-dark-blue mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be the global leader in cybersecurity and technology solutions, known for our innovation, 
                reliability, and customer-centric approach. We envision a world where every business can 
                operate securely and confidently in the digital landscape.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-dark-blue mb-4 font-poppins">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-10 h-10 text-dark-blue" />
              </div>
              <h3 className="text-xl font-semibold text-dark-blue mb-2">Trust</h3>
              <p className="text-gray-600">Building lasting relationships through transparency and reliability</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-10 h-10 text-security-green" />
              </div>
              <h3 className="text-xl font-semibold text-dark-blue mb-2">Excellence</h3>
              <p className="text-gray-600">Delivering superior quality in every solution we provide</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-10 h-10 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-dark-blue mb-2">Collaboration</h3>
              <p className="text-gray-600">Working together to achieve shared success</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-10 h-10 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-dark-blue mb-2">Passion</h3>
              <p className="text-gray-600">Driven by our commitment to making a difference</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-dark-blue mb-4 font-poppins">Why Choose Ascend Root Solutions?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover what sets us apart from the competition
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-dark-blue mb-6">Our Expertise</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-security-green mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-dark-blue mb-1">Certified Professionals</h4>
                    <p className="text-gray-600">Our team holds industry-recognized certifications in cybersecurity and development</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-security-green mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-dark-blue mb-1">Proven Track Record</h4>
                    <p className="text-gray-600">Successfully delivered hundreds of projects across various industries</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-security-green mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-dark-blue mb-1">Latest Technology</h4>
                    <p className="text-gray-600">We stay updated with the latest security threats and technological advancements</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-dark-blue mb-6">Our Approach</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-security-green mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-dark-blue mb-1">Customized Solutions</h4>
                    <p className="text-gray-600">Tailored strategies to meet your specific business needs</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-security-green mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-dark-blue mb-1">24/7 Support</h4>
                    <p className="text-gray-600">Round-the-clock assistance to ensure your systems remain secure</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-security-green mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-dark-blue mb-1">Continuous Improvement</h4>
                    <p className="text-gray-600">Regular updates and enhancements to keep you ahead of threats</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-dark-blue to-security-green">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6 font-poppins">
            Ready to Work Together?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join the growing list of satisfied clients who trust Ascend Root Solutions 
            for their cybersecurity and technology needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="bg-white text-dark-blue px-8 py-4 rounded-full font-semibold hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center">
              Start Your Journey
              <ArrowRight className="ml-2 w-5 h-5" />
            </a>
            <a href="/contact" className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-dark-blue transition-all duration-300 transform hover:scale-105">
              Contact Our Team
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
