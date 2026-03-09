import React from 'react';
import { Shield, Search, Globe, Smartphone, Cloud, Network, Users, AlertTriangle, CheckCircle, ArrowRight, FileText, Lock } from 'lucide-react';

const BusinessCyberSecurity = () => {
  const services = [
    {
      icon: Search,
      title: 'Vulnerability Assessment',
      description: 'Comprehensive evaluation of your systems to identify security weaknesses before they can be exploited.',
      features: ['System Scanning', 'Risk Assessment', 'Security Gap Analysis', 'Remediation Planning']
    },
    {
      icon: Globe,
      title: 'Web Application Penetration Testing',
      description: 'Ethical hacking of your web applications to discover and fix security vulnerabilities.',
      features: ['OWASP Top 10 Testing', 'Authentication Testing', 'Session Management', 'Input Validation']
    },
    {
      icon: Smartphone,
      title: 'Mobile Application Penetration Testing',
      description: 'Security testing of mobile apps to ensure they are protected against common mobile threats.',
      features: ['iOS Security Testing', 'Android Security Testing', 'API Security', 'Data Storage Security']
    },
    {
      icon: FileText,
      title: 'API Application Penetration Testing',
      description: 'Thorough testing of your APIs to identify security flaws and ensure secure data exchange.',
      features: ['REST API Testing', 'Authentication Testing', 'Rate Limiting', 'Data Validation']
    },
    {
      icon: Cloud,
      title: 'Cloud Application Penetration Testing',
      description: 'Security assessment of cloud-based applications and infrastructure.',
      features: ['Cloud Configuration', 'Access Controls', 'Data Encryption', 'Compliance Testing']
    },
    {
      icon: Network,
      title: 'Network Security',
      description: 'Comprehensive network security solutions to protect your business infrastructure.',
      features: ['Firewall Configuration', 'Intrusion Detection', 'Network Segmentation', 'VPN Setup']
    },
    {
      icon: AlertTriangle,
      title: 'Phishing & Fraud Protection',
      description: 'Advanced protection against phishing attacks and online fraud targeting your business.',
      features: ['Email Security', 'Phishing Simulation', 'Fraud Detection', 'Employee Training']
    },
    {
      icon: Users,
      title: 'Employee Cyber Awareness Training',
      description: 'Comprehensive training programs to educate your staff on cybersecurity best practices.',
      features: ['Security Awareness', 'Phishing Recognition', 'Data Protection', 'Incident Response']
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-dark-blue to-security-green">
        <div className="container mx-auto px-4">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 font-poppins animate-fade-in-up">
              Business Cyber Security
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Enterprise-grade security solutions to protect your business from cyber threats. 
              Safeguard your assets, data, and reputation with our comprehensive security services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="bg-white text-dark-blue px-8 py-4 rounded-full font-semibold hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center">
                Get Free Security Assessment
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
              <h2 className="text-4xl font-bold text-dark-blue mb-6 font-poppins">Protect Your Business</h2>
              <p className="text-lg text-gray-600 mb-6">
                In today's digital landscape, businesses face increasingly sophisticated cyber threats. 
                A single security breach can result in significant financial loss, reputational damage, 
                and legal consequences.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Our Business Cyber Security services provide enterprise-grade protection tailored to 
                your specific industry and business needs. We combine advanced technology with expert 
                knowledge to create a robust security posture that evolves with emerging threats.
              </p>
              <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded">
                <h3 className="text-xl font-semibold text-red-700 mb-2">Critical Statistics</h3>
                <p className="text-gray-700">
                  60% of small businesses close within 6 months of a cyber attack. 
                  Don't let your business become another statistic.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-green-100 rounded-2xl p-8">
              <Lock className="w-32 h-32 text-dark-blue mx-auto mb-6" />
              <div className="text-center">
                <h3 className="text-2xl font-bold text-dark-blue mb-4">Enterprise Protection</h3>
                <p className="text-gray-600">Advanced security for modern businesses</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-dark-blue mb-4 font-poppins">Our Business Security Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive security solutions to protect every aspect of your business
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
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

      {/* Security Process */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-dark-blue mb-4 font-poppins">Our Security Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A systematic approach to securing your business
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-dark-blue text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                1
              </div>
              <h3 className="text-lg font-semibold text-dark-blue mb-2">Discovery</h3>
              <p className="text-gray-600 text-sm">Assess your current security posture</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-dark-blue text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                2
              </div>
              <h3 className="text-lg font-semibold text-dark-blue mb-2">Analysis</h3>
              <p className="text-gray-600 text-sm">Identify vulnerabilities and risks</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-dark-blue text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                3
              </div>
              <h3 className="text-lg font-semibold text-dark-blue mb-2">Strategy</h3>
              <p className="text-gray-600 text-sm">Develop comprehensive security plan</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-dark-blue text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                4
              </div>
              <h3 className="text-lg font-semibold text-dark-blue mb-2">Implementation</h3>
              <p className="text-gray-600 text-sm">Deploy security measures and controls</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-dark-blue text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                5
              </div>
              <h3 className="text-lg font-semibold text-dark-blue mb-2">Monitoring</h3>
              <p className="text-gray-600 text-sm">Continuous monitoring and improvement</p>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-dark-blue mb-4 font-poppins">Industries We Serve</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized security solutions for your industry
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-gray-50 rounded-lg p-6 text-center hover:bg-blue-50 transition-colors duration-300">
              <h3 className="font-semibold text-dark-blue">Finance</h3>
            </div>
            <div className="bg-gray-50 rounded-lg p-6 text-center hover:bg-blue-50 transition-colors duration-300">
              <h3 className="font-semibold text-dark-blue">Healthcare</h3>
            </div>
            <div className="bg-gray-50 rounded-lg p-6 text-center hover:bg-blue-50 transition-colors duration-300">
              <h3 className="font-semibold text-dark-blue">E-commerce</h3>
            </div>
            <div className="bg-gray-50 rounded-lg p-6 text-center hover:bg-blue-50 transition-colors duration-300">
              <h3 className="font-semibold text-dark-blue">Manufacturing</h3>
            </div>
            <div className="bg-gray-50 rounded-lg p-6 text-center hover:bg-blue-50 transition-colors duration-300">
              <h3 className="font-semibold text-dark-blue">Education</h3>
            </div>
            <div className="bg-gray-50 rounded-lg p-6 text-center hover:bg-blue-50 transition-colors duration-300">
              <h3 className="font-semibold text-dark-blue">Government</h3>
            </div>
            <div className="bg-gray-50 rounded-lg p-6 text-center hover:bg-blue-50 transition-colors duration-300">
              <h3 className="font-semibold text-dark-blue">Legal</h3>
            </div>
            <div className="bg-gray-50 rounded-lg p-6 text-center hover:bg-blue-50 transition-colors duration-300">
              <h3 className="font-semibold text-dark-blue">Technology</h3>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-dark-blue to-security-green">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6 font-poppins">
            Secure Your Business Today
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Don't wait for a security breach to happen. Protect your business, customers, 
            and reputation with our comprehensive cybersecurity solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="bg-white text-dark-blue px-8 py-4 rounded-full font-semibold hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center">
              Schedule Security Assessment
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

export default BusinessCyberSecurity;
