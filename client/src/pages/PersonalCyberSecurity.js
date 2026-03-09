import React from 'react';
import { Shield, Smartphone, Home, Users, Lock, Cloud, Database, Key, Eye, AlertTriangle, CheckCircle, ArrowRight } from 'lucide-react';

const PersonalCyberSecurity = () => {
  const services = [
    {
      icon: Smartphone,
      title: 'Mobile Security Scanning',
      description: 'Comprehensive security assessment of your mobile devices to detect vulnerabilities and malware.',
      features: ['iOS & Android Security', 'App Vulnerability Scanning', 'Device Hardening', 'Security Configuration']
    },
    {
      icon: Home,
      title: 'Home Network Security',
      description: 'Protect your home network from unauthorized access and cyber threats with advanced security measures.',
      features: ['Router Security Setup', 'WiFi Encryption', 'Network Monitoring', 'Intrusion Detection']
    },
    {
      icon: Users,
      title: 'Social Media Protection',
      description: 'Safeguard your social media accounts from hacking, impersonation, and privacy breaches.',
      features: ['Account Security Audit', 'Privacy Settings', 'Two-Factor Authentication', 'Recovery Planning']
    },
    {
      icon: Lock,
      title: 'Anti Spyware Protection',
      description: 'Detect and remove spyware, adware, and other malicious software from your devices.',
      features: ['Spyware Detection', 'Malware Removal', 'Real-time Protection', 'System Cleanup']
    },
    {
      icon: AlertTriangle,
      title: 'Ransomware Protection',
      description: 'Advanced protection against ransomware attacks with backup and recovery solutions.',
      features: ['Ransomware Prevention', 'Data Backup', 'Recovery Planning', 'Security Training']
    },
    {
      icon: Shield,
      title: 'Malware Prevention',
      description: 'Proactive measures to prevent malware infections and keep your devices secure.',
      features: ['Antivirus Setup', 'Firewall Configuration', 'Safe Browsing', 'Regular Scans']
    },
    {
      icon: Cloud,
      title: 'Cloud Storage Solution',
      description: 'Secure cloud storage solutions with encryption and access control for your personal data.',
      features: ['Encrypted Storage', 'Secure Sharing', 'Access Control', 'Data Backup']
    },
    {
      icon: Database,
      title: 'Data Backup Solution',
      description: 'Automated backup solutions to ensure your important data is always protected.',
      features: ['Automated Backups', 'Cloud Storage', 'Local Backup', 'Recovery Testing']
    },
    {
      icon: Key,
      title: 'Password Manager Setup',
      description: 'Professional setup and configuration of password managers for enhanced security.',
      features: ['Password Manager Setup', 'Secure Password Generation', 'Family Sharing', 'Emergency Access']
    },
    {
      icon: Eye,
      title: 'Dark Web Monitoring',
      description: 'Continuous monitoring of the dark web for your personal information and credentials.',
      features: ['Dark Web Scanning', 'Breach Alerts', 'Identity Monitoring', 'Risk Assessment']
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-dark-blue to-security-green">
        <div className="container mx-auto px-4">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 font-poppins animate-fade-in-up">
              Personal Cyber Security
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Comprehensive protection for your digital life. Safeguard your personal data, 
              devices, and online presence with our expert security solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="bg-white text-dark-blue px-8 py-4 rounded-full font-semibold hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center">
                Get Free Consultation
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
              <a href="/contact" className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-dark-blue transition-all duration-300 transform hover:scale-105">
                Contact Security Expert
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
              <h2 className="text-4xl font-bold text-dark-blue mb-6 font-poppins">Protect Your Digital Life</h2>
              <p className="text-lg text-gray-600 mb-6">
                In today's digital world, your personal information is constantly at risk. 
                From social media accounts to financial data, cybercriminals are always looking 
                for ways to exploit vulnerabilities.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Our Personal Cyber Security services provide comprehensive protection for all 
                aspects of your digital life. We use industry-leading tools and techniques to 
                identify vulnerabilities, implement security measures, and provide ongoing monitoring 
                to keep you safe.
              </p>
              <div className="bg-blue-50 border-l-4 border-dark-blue p-6 rounded">
                <h3 className="text-xl font-semibold text-dark-blue mb-2">Did you know?</h3>
                <p className="text-gray-700">
                  Every 39 seconds, there is a new attack somewhere on the web. 
                  Don't wait until it's too late - protect yourself today.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-green-100 rounded-2xl p-8">
              <Shield className="w-32 h-32 text-dark-blue mx-auto mb-6" />
              <div className="text-center">
                <h3 className="text-2xl font-bold text-dark-blue mb-4">Complete Protection</h3>
                <p className="text-gray-600">From devices to data, we've got you covered</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-dark-blue mb-4 font-poppins">Our Personal Security Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive solutions to protect every aspect of your digital life
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                  <service.icon className="w-8 h-8 text-dark-blue" />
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

      {/* Additional Services */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-dark-blue mb-4 font-poppins">Additional Security Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Enhanced protection and support services for complete peace of mind
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-dark-blue mb-4">Safe Browsing & VPN Setup</h3>
              <p className="text-gray-600 mb-4">
                Configure secure browsing practices and VPN solutions to protect your online activities 
                from prying eyes and cyber threats.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="w-4 h-4 text-security-green mr-2" />
                  Secure Browser Configuration
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="w-4 h-4 text-security-green mr-2" />
                  VPN Setup & Configuration
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="w-4 h-4 text-security-green mr-2" />
                  Privacy Protection Tools
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-dark-blue mb-4">Cyber Awareness & Support</h3>
              <p className="text-gray-600 mb-4">
                Ongoing education and support to help you stay informed about the latest threats 
                and best practices for personal cybersecurity.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="w-4 h-4 text-security-green mr-2" />
                  Security Awareness Training
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="w-4 h-4 text-security-green mr-2" />
                  Incident Response Support
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="w-4 h-4 text-security-green mr-2" />
                  24/7 Emergency Support
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-dark-blue mb-4 font-poppins">How We Protect You</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our systematic approach to ensuring your digital security
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-dark-blue text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold text-dark-blue mb-2">Assessment</h3>
              <p className="text-gray-600">Comprehensive security audit of your devices and online presence</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-dark-blue text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold text-dark-blue mb-2">Planning</h3>
              <p className="text-gray-600">Customized security strategy based on your specific needs</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-dark-blue text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold text-dark-blue mb-2">Implementation</h3>
              <p className="text-gray-600">Deploy security measures and configure protection tools</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-dark-blue text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                4
              </div>
              <h3 className="text-xl font-semibold text-dark-blue mb-2">Monitoring</h3>
              <p className="text-gray-600">Ongoing monitoring and support to maintain your security</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-dark-blue to-security-green">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6 font-poppins">
            Don't Wait Until It's Too Late
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Take control of your digital security today. Our experts are ready to help you 
            protect what matters most.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="bg-white text-dark-blue px-8 py-4 rounded-full font-semibold hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center">
              Get Protected Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </a>
            <a href="/contact" className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-dark-blue transition-all duration-300 transform hover:scale-105">
              Contact Security Team
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PersonalCyberSecurity;
