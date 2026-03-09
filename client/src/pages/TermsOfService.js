import React from 'react';
import { Shield, FileText, AlertTriangle, CheckCircle, Users, Globe, Lock } from 'lucide-react';

const TermsOfService = () => {
  return (
    <div className="pt-16 min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-dark-blue to-security-green">
        <div className="container mx-auto px-4">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 font-poppins animate-fade-in-up">
              Terms of Service
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Our terms and conditions for using Ascend Root Solutions services.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            
            {/* Introduction */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-dark-blue mb-6 font-poppins">Terms of Service</h2>
              <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                Welcome to Ascend Root Solutions. These Terms of Service govern your use of our cybersecurity 
                technology development services, and digital products. By accessing or using our services, you agree to be bound by these terms.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Please read these terms carefully before using our services. If you do not agree to these terms, 
                please do not use our services.
              </p>
            </div>

            {/* Services Description */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <Shield className="w-8 h-8 text-dark-blue mr-3" />
                <h2 className="text-3xl font-bold text-dark-blue font-poppins">Our Services</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-dark-blue mb-4">Cybersecurity Services</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Personal Cyber Security Assessments</li>
                    <li>• Security Consulting</li>
                    <li>• Employee Training</li>
                  </ul>
                </div>

                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-dark-blue mb-4">Technology Development</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Web Application Development</li>
                    <li>• Mobile App Development</li>
                    <li>• API Development</li>
                    <li>• CRM Integrations</li>
                    <li>• Technical Consulting</li>
                  </ul>
                </div>

                <div className="bg-purple-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-dark-blue mb-4">Digital Products</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• E-books and Digital Guides</li>
                    <li>• Online Courses and Training Materials</li>
                    <li>• Downloadable Security Resources</li>
                    <li>• Digital Templates and Tools</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Client Responsibilities */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <Users className="w-8 h-8 text-dark-blue mr-3" />
                <h2 className="text-3xl font-bold text-dark-blue font-poppins">Client Responsibilities</h2>
              </div>
              
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-dark-blue mb-3">Accurate Information</h3>
                  <p className="text-gray-700">
                    You agree to provide accurate, complete, and current information when using our services. 
                    You are responsible for maintaining the confidentiality of your account credentials.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-dark-blue mb-3">Cooperation</h3>
                  <p className="text-gray-700">
                    You agree to cooperate with our team during service delivery, providing necessary access 
                    and information required to complete our services effectively.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-dark-blue mb-3">Payment Terms</h3>
                  <p className="text-gray-700">
                    You agree to pay all fees associated with our services and digital products as outlined in your service agreement. 
                    Payment terms and schedules will be clearly communicated before service commencement or product purchase.
                  </p>
                </div>
              </div>
            </div>

            {/* Service Limitations */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <AlertTriangle className="w-8 h-8 text-dark-blue mr-3" />
                <h2 className="text-3xl font-bold text-dark-blue font-poppins">Service Limitations & Disclaimers</h2>
              </div>
              
              <div className="bg-yellow-50 rounded-xl p-8">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-dark-blue mb-2">Security Limitations</h3>
                    <p className="text-gray-700">
                      While we implement industry-standard security measures, no system is completely immune to security breaches. 
                      We cannot guarantee absolute security against all threats.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-dark-blue mb-2">Service Availability</h3>
                    <p className="text-gray-700">
                      We strive to maintain high service availability but cannot guarantee uninterrupted service. 
                      Scheduled maintenance and unexpected downtime may occur.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-dark-blue mb-2">Third-Party Services</h3>
                    <p className="text-gray-700">
                      Our services may integrate with third-party platforms. We are not responsible for the availability, 
                      security, or performance of external services.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Intellectual Property */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <FileText className="w-8 h-8 text-dark-blue mr-3" />
                <h2 className="text-3xl font-bold text-dark-blue font-poppins">Intellectual Property</h2>
              </div>
              
              <div className="space-y-6">
                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-dark-blue mb-3">Our Content</h3>
                  <p className="text-gray-700">
                    All content, materials, and intellectual property developed by Ascend Root Solutions remain our property 
                    unless otherwise specified in a written agreement.
                  </p>
                </div>

                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-dark-blue mb-3">Client Materials</h3>
                  <p className="text-gray-700">
                    You retain ownership of your existing systems, data, and materials. We may use your feedback 
                    and testimonials for marketing purposes with your consent.
                  </p>
                </div>
              </div>
            </div>

            {/* Confidentiality */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <Lock className="w-8 h-8 text-dark-blue mr-3" />
                <h2 className="text-3xl font-bold text-dark-blue font-poppins">Confidentiality</h2>
              </div>
              
              <div className="bg-purple-50 rounded-xl p-8">
                <p className="text-lg text-gray-700 mb-6">
                  Both parties agree to maintain confidentiality of all proprietary information shared during our engagement. 
                  This includes but is not limited to:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-dark-blue mb-2">Our Confidential Information</h3>
                    <ul className="space-y-1 text-gray-700">
                      <li>• Proprietary methodologies</li>
                      <li>• Security techniques</li>
                      <li>• Business strategies</li>
                      <li>• Client lists</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-dark-blue mb-2">Client Confidential Information</h3>
                    <ul className="space-y-1 text-gray-700">
                      <li>• Business data</li>
                      <li>• System configurations</li>
                      <li>• Security vulnerabilities</li>
                      <li>• Personal information</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Termination */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-dark-blue mb-6 font-poppins">Service Termination</h2>
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-dark-blue mb-3">Termination by Client</h3>
                  <p className="text-gray-700">
                    You may terminate our services at any time with written notice. You will be responsible for 
                    payments for services rendered up to the termination date.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-dark-blue mb-3">Termination by Us</h3>
                  <p className="text-gray-700">
                    We reserve the right to terminate services for violation of these terms, non-payment, 
                    or if continued service would violate applicable laws.
                  </p>
                </div>
              </div>
            </div>

            {/* Limitation of Liability */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-dark-blue mb-6 font-poppins">Limitation of Liability</h2>
              <div className="bg-red-50 rounded-xl p-8">
                <p className="text-lg text-gray-700 mb-4">
                  To the fullest extent permitted by law:
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li>• Our liability is limited to the fees paid for our services</li>
                  <li>• We are not liable for indirect, incidental, or consequential damages</li>
                  <li>• We are not liable for lost profits or business interruption</li>
                  <li>• Our total liability shall not exceed the amount paid for services</li>
                </ul>
              </div>
            </div>

            {/* Governing Law */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <Globe className="w-8 h-8 text-dark-blue mr-3" />
                <h2 className="text-3xl font-bold text-dark-blue font-poppins">Governing Law & Dispute Resolution</h2>
              </div>
              
              <div className="bg-gray-50 rounded-xl p-6">
                <p className="text-lg text-gray-700 mb-4">
                  These terms are governed by the laws of India. Any disputes arising from these terms 
                  shall be resolved through good faith negotiation and, if necessary, through arbitration 
                  in accordance with Indian arbitration laws.
                </p>
              </div>
            </div>

            {/* Contact Information */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-dark-blue mb-6 font-poppins">Contact Us</h2>
              <div className="bg-blue-50 rounded-xl p-8">
                <p className="text-lg text-gray-700 mb-6">
                  If you have questions about these Terms of Service, please contact us:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-dark-blue mb-2">Email</h3>
                    <p className="text-gray-700">support@ascendroot.com</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-dark-blue mb-2">Phone</h3>
                    <p className="text-gray-700">+91 78518 01381</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Last Updated */}
            <div className="text-center">
              <div className="bg-gray-100 rounded-xl p-6">
                <p className="text-gray-600">
                  Last updated: January 2026<br/>
                  © 2026 Ascend Root Solutions. All rights reserved.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsOfService;
