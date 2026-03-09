import React, { useState } from 'react';
import { Shield, Lock, Users, Smartphone, Cloud, ChevronDown, ChevronUp, Mail, Phone, MapPin, Clock, CheckCircle, AlertCircle } from 'lucide-react';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      category: "General Questions",
      icon: Shield,
      questions: [
        {
          question: "What services does Ascend Root Solutions offer?",
          answer: "We offer comprehensive cybersecurity solutions including Personal Cyber Security and Startup Tech Development. Our services cover everything from individual protection to custom technology development."
        },
        {
          question: "How long does a typical security assessment take?",
          answer: "A typical security assessment takes 3-5 business days for small to medium organizations and 1-2 weeks for larger enterprises. We provide detailed reports and remediation recommendations."
        },
        {
          question: "Do you provide ongoing support after implementation?",
          answer: "Yes, we offer 24/7 monitoring and support packages. Our team is always available to address security incidents and provide assistance when needed."
        }
      ]
    },
    {
      category: "Cybersecurity Services",
      icon: Lock,
      questions: [
        {
          question: "What is included in Personal Cyber Security?",
          answer: "Our Personal Cyber Security includes mobile security scanning, home network protection, social media protection, anti-spyware solutions, ransomware protection, malware prevention, cloud storage solutions, data backup, password manager setup, and dark web monitoring."
        },
        {
          question: "How often should we conduct penetration testing?",
          answer: "We recommend quarterly penetration testing for most businesses, monthly for high-risk industries, and after any significant system changes. Regular testing helps identify new vulnerabilities before attackers can exploit them."
        },
        {
          question: "Do you help with compliance requirements?",
          answer: "Yes, we assist with various compliance standards including ISO 27001, GDPR, PCI DSS, and industry-specific regulations. We provide documentation and implementation support."
        }
      ]
    },
    {
      category: "Technical Support",
      icon: Smartphone,
      questions: [
        {
          question: "What is your response time for security incidents?",
          answer: "We guarantee response within 2 hours for critical security incidents, 4 hours for high-priority issues, and 24 hours for standard requests. Our emergency hotline is available 24/7."
        },
        {
          question: "Do you offer remote support?",
          answer: "Yes, we provide secure remote support worldwide. Our team can access your systems securely with your permission to diagnose and resolve issues without requiring on-site visits."
        },
        {
          question: "What technologies do you work with?",
          answer: "We work with all major platforms including Windows, macOS, Linux, iOS, Android, and various cloud platforms. Our expertise covers networks, applications, and infrastructure."
        }
      ]
    },
    {
      category: "Pricing & Contracts",
      icon: Cloud,
      questions: [
        {
          question: "Do you offer free consultations?",
          answer: "Yes, we provide free initial consultations to assess your needs and recommend appropriate solutions. Contact us to schedule your complimentary security assessment."
        },
        {
          question: "What payment methods do you accept?",
          answer: "We accept bank transfers, credit cards, and digital payments. Payment terms are flexible based on project scope and duration."
        },
        {
          question: "Do you offer service level agreements (SLAs)?",
          answer: "Yes, we provide comprehensive SLAs for enterprise clients with guaranteed response times, uptime requirements, and service quality metrics."
        }
      ]
    }
  ];

  const toggleQuestion = (categoryIndex, questionIndex) => {
    const currentIndex = `${categoryIndex}-${questionIndex}`;
    setActiveIndex(activeIndex === currentIndex ? null : currentIndex);
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-dark-blue to-security-green">
        <div className="container mx-auto px-4">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 font-poppins animate-fade-in-up">
              Frequently Asked Questions
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Find answers to common questions about our cybersecurity and technology services
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="bg-white text-dark-blue px-8 py-4 rounded-full font-semibold hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center">
                Still Have Questions?
                <Mail className="ml-2 w-5 h-5" />
              </a>
              <a href="/contact" className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-dark-blue transition-all duration-300 transform hover:scale-105">
                Get Expert Help
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-dark-blue mb-4 font-poppins">Browse by Category</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Find answers specific to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {faqs.map((category, categoryIndex) => {
              const Icon = category.icon;
              return (
                <div key={categoryIndex} className="bg-gray-50 rounded-xl p-6 hover:bg-blue-50 transition-colors duration-300">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                      <Icon className="w-6 h-6 text-dark-blue" />
                    </div>
                    <h3 className="text-xl font-bold text-dark-blue">{category.category}</h3>
                  </div>
                  <p className="text-gray-600 mb-4">
                    {category.questions.length} questions in this category
                  </p>
                </div>
              );
            })}
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-4">
            {faqs.map((category, categoryIndex) => (
              <div key={categoryIndex} className="mb-12">
                <h3 className="text-2xl font-bold text-dark-blue mb-6 flex items-center">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                    <category.icon className="w-4 h-4 text-dark-blue" />
                  </div>
                  {category.category}
                </h3>
                
                <div className="space-y-4">
                  {category.questions.map((faq, questionIndex) => {
                    const isActive = activeIndex === `${categoryIndex}-${questionIndex}`;
                    return (
                      <div key={questionIndex} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                        <button
                          onClick={() => toggleQuestion(categoryIndex, questionIndex)}
                          className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                        >
                          <span className="font-medium text-gray-800">{faq.question}</span>
                          {isActive ? (
                            <ChevronUp className="w-5 h-5 text-dark-blue flex-shrink-0" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-dark-blue flex-shrink-0" />
                          )}
                        </button>
                        
                        {isActive && (
                          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                            <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-dark-blue mb-4">Still Need Help?</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Can't find the answer you're looking for? Our expert team is here to help.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-2xl transition-all duration-300">
                <Mail className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-dark-blue mb-2">Email Support</h3>
                <p className="text-gray-600 mb-4">Get detailed responses within 24 hours</p>
                <a href="mailto:support@ascendroot.com" className="text-blue-600 font-semibold hover:text-blue-700 transition-colors duration-200">
                  Send Email
                </a>
              </div>
              
              <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-2xl transition-all duration-300">
                <Clock className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-dark-blue mb-2">Quick Response</h3>
                <p className="text-gray-600 mb-4">Average response time: 2-4 hours</p>
                <a href="/contact" className="text-green-600 font-semibold hover:text-green-700 transition-colors duration-200">
                  Contact Now
                </a>
              </div>
              
              <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-2xl transition-all duration-300">
                <MapPin className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-dark-blue mb-2">Global Support</h3>
                <p className="text-gray-600 mb-4">Serving clients worldwide remotely</p>
                <a href="/contact" className="text-purple-600 font-semibold hover:text-purple-700 transition-colors duration-200">
                  Get Help
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
