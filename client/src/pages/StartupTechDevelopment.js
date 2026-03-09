import React from 'react';
import { Code, Globe, Smartphone, Layout, Database, Zap, Search, Palette, Users, CheckCircle, ArrowRight, Rocket } from 'lucide-react';

const StartupTechDevelopment = () => {
  const services = [
    {
      icon: Globe,
      title: 'Business Website Development',
      description: 'Professional, responsive websites that showcase your brand and drive business growth.',
      features: ['Custom Design', 'Responsive Layout', 'SEO Optimization', 'Fast Loading', 'CMS Integration']
    },
    {
      icon: Layout,
      title: 'E-commerce Website Development',
      description: 'Powerful online stores with secure payment processing and inventory management.',
      features: ['Shopping Cart', 'Payment Gateway', 'Inventory Management', 'Order Tracking', 'Analytics']
    },
    {
      icon: Smartphone,
      title: 'Android & iOS Mobile App Development',
      description: 'Native and cross-platform mobile applications for iOS and Android devices.',
      features: ['Native Apps', 'Cross-Platform', 'App Store Deployment', 'Push Notifications', 'Offline Support']
    },
    {
      icon: Layout,
      title: 'Admin Dashboards',
      description: 'Custom admin panels for managing your business operations and data.',
      features: ['Data Visualization', 'User Management', 'Analytics', 'Reporting', 'Real-time Updates']
    },
    {
      icon: Database,
      title: 'CRM Integrations',
      description: 'Seamless integration with popular CRM systems to streamline your workflow.',
      features: ['Salesforce Integration', 'HubSpot Integration', 'Custom CRM', 'Data Migration', 'API Development']
    },
    {
      icon: Zap,
      title: 'API Integrations',
      description: 'Connect your applications with third-party services and APIs.',
      features: ['REST APIs', 'GraphQL', 'Webhook Integration', 'Authentication', 'Data Sync']
    },
    {
      icon: Search,
      title: 'SEO-Optimized Structure',
      description: 'Build your digital presence with search engine optimization in mind.',
      features: ['On-Page SEO', 'Technical SEO', 'Content Strategy', 'Local SEO', 'Analytics Setup']
    },
    {
      icon: Palette,
      title: 'Device Responsive UI Design',
      description: 'Beautiful, user-friendly interfaces that work perfectly on all devices.',
      features: ['Mobile-First Design', 'Cross-Browser Compatibility', 'Accessibility', 'UX/UI Design', 'Prototyping']
    }
  ];

  const technologies = [
    { name: 'React.js', category: 'Frontend' },
    { name: 'Node.js', category: 'Backend' },
    { name: 'React Native', category: 'Mobile' },
    { name: 'Flutter', category: 'Mobile' },
    { name: 'MongoDB', category: 'Database' },
    { name: 'MySQL', category: 'Database' },
    { name: 'PostgreSQL', category: 'Database' },
    { name: 'AWS', category: 'Cloud' },
    { name: 'Google Cloud', category: 'Cloud' },
    { name: 'Docker', category: 'DevOps' },
    { name: 'Kubernetes', category: 'DevOps' },
    { name: 'GraphQL', category: 'API' }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-dark-blue to-security-green">
        <div className="container mx-auto px-4">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 font-poppins animate-fade-in-up">
              Startup Tech Development
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Transform your ideas into powerful digital solutions. We build custom websites, 
              mobile apps, and technology platforms that accelerate your startup's growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold hover:bg-purple-50 transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center">
                Get Free Project Consultation
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
              <a href="/contact" className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-purple-600 transition-all duration-300 transform hover:scale-105">
                Contact Developer Team
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-dark-blue mb-6 font-poppins">Build Your Digital Future</h2>
              <p className="text-lg text-gray-600 mb-6">
                In today's competitive startup landscape, having the right technology is crucial for success. 
                Your digital presence is often the first interaction customers have with your brand.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Our Startup Tech Development services are designed to transform your vision into reality. 
                We combine cutting-edge technology with industry best practices to build scalable, secure, 
                and user-friendly solutions that grow with your business.
              </p>
              <div className="bg-green-50 border-l-4 border-security-green p-6 rounded">
                <h3 className="text-xl font-semibold text-security-green mb-2">Startup-Focused Approach</h3>
                <p className="text-gray-700">
                  We understand startup challenges - limited resources, tight deadlines, and the need for rapid iteration. 
                  Our agile development process ensures you get to market faster.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-8">
              <Rocket className="w-32 h-32 text-purple-600 mx-auto mb-6" />
              <div className="text-center">
                <h3 className="text-2xl font-bold text-dark-blue mb-4">Launch Faster</h3>
                <p className="text-gray-600">From idea to deployment in record time</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-dark-blue mb-4 font-poppins">Our Development Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive technology solutions for startups and growing businesses
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                  <service.icon className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-dark-blue mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-700">
                      <CheckCircle className="w-3 h-3 text-security-green mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-dark-blue mb-4 font-poppins">Technologies We Use</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Cutting-edge tools and frameworks to build modern applications
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {technologies.map((tech, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6 text-center hover:bg-purple-50 transition-colors duration-300">
                <Code className="w-8 h-8 text-purple-600 mx-auto mb-3" />
                <h3 className="font-semibold text-dark-blue text-sm">{tech.name}</h3>
                <p className="text-xs text-gray-500 mt-1">{tech.category}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Development Process */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-dark-blue mb-4 font-poppins">Our Development Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Agile methodology for rapid and reliable delivery
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                1
              </div>
              <h3 className="text-lg font-semibold text-dark-blue mb-2">Discovery</h3>
              <p className="text-gray-600 text-sm">Understand your vision and requirements</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                2
              </div>
              <h3 className="text-lg font-semibold text-dark-blue mb-2">Design</h3>
              <p className="text-gray-600 text-sm">Create wireframes and UI/UX designs</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                3
              </div>
              <h3 className="text-lg font-semibold text-dark-blue mb-2">Development</h3>
              <p className="text-gray-600 text-sm">Build your solution with agile sprints</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                4
              </div>
              <h3 className="text-lg font-semibold text-dark-blue mb-2">Testing</h3>
              <p className="text-gray-600 text-sm">Rigorous testing and quality assurance</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                5
              </div>
              <h3 className="text-lg font-semibold text-dark-blue mb-2">Deployment</h3>
              <p className="text-gray-600 text-sm">Launch and ongoing support</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6 font-poppins">
            Ready to Build Your Dream?
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Let's turn your startup idea into a reality. Our expert developers are ready 
            to help you build the next big thing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold hover:bg-purple-50 transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center">
              Start Your Project
              <ArrowRight className="ml-2 w-5 h-5" />
            </a>
            <a href="/contact" className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-purple-600 transition-all duration-300 transform hover:scale-105">
              Contact Development Team
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StartupTechDevelopment;
