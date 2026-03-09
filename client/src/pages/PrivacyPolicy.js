import React from 'react';
import { Shield, Lock, Eye, Database, User } from 'lucide-react';

const PrivacyPolicy = () => {
  return (
    <div className="pt-16 min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-dark-blue to-security-green">
        <div className="container mx-auto px-4">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 font-poppins animate-fade-in-up">
              Privacy Policy
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Your privacy is our priority. Learn how we protect and handle your information.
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
              <h2 className="text-3xl font-bold text-dark-blue mb-6 font-poppins">Introduction</h2>
              <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                At Ascend Root Solutions, we are committed to protecting your privacy and ensuring the security of your personal information. 
                This Privacy Policy outlines how we collect, use, and safeguard your data when you use our cybersecurity and technology services,
                including our digital products such as e-books and online resources.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                This policy applies to all services offered by Ascend Root Solutions, including our website, contact forms, 
                digital products (e-books, online courses, downloadable resources), and any digital communications with our clients.
              </p>
            </div>

            {/* Information We Collect */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <Database className="w-8 h-8 text-dark-blue mr-3" />
                <h2 className="text-3xl font-bold text-dark-blue font-poppins">Information We Collect</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-dark-blue mb-4">Personal Information</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Full name and contact details</li>
                    <li>• Email address and phone number</li>
                    <li>• Company information (when applicable)</li>
                    <li>• Service requirements and preferences</li>
                    <li>• Digital product purchase history</li>
                    <li>• Download and access logs for digital resources</li>
                  </ul>
                </div>

                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-dark-blue mb-4">Technical Information</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• IP address and browser information</li>
                    <li>• Device and usage data</li>
                    <li>• Cookies and tracking data</li>
                    <li>• Service interaction logs</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Cookie Policy */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <Lock className="w-8 h-8 text-dark-blue mr-3" />
                <h2 className="text-3xl font-bold text-dark-blue font-poppins">Cookie Policy</h2>
              </div>
              <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                Our website uses cookies to enhance your browsing experience, analyze site traffic, and understand where our visitors are coming from. Cookies are small text files stored on your device when you visit a website.
              </p>
              <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                Specifically, we use Google Analytics cookies to collect anonymous information about how visitors use our site. This helps us improve our website's functionality and content. The data collected includes the number of visitors, the pages they visit, and the duration of their stay.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                When you first visit our site, you are presented with a cookie consent banner, allowing you to accept or decline the use of non-essential cookies. Your choice is remembered for future visits. You can manage your cookie preferences at any time through your browser settings.
              </p>
            </div>

            {/* How We Use Your Information */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <Eye className="w-8 h-8 text-dark-blue mr-3" />
                <h2 className="text-3xl font-bold text-dark-blue font-poppins">How We Use Your Information</h2>
              </div>
              
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-dark-blue mb-3">Service Provision</h3>
                  <p className="text-gray-700">
                    We use your information to provide cybersecurity assessments, technology development services, 
                    digital product delivery, and ongoing support tailored to your specific needs.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-dark-blue mb-3">Communication</h3>
                  <p className="text-gray-700">
                    To respond to inquiries, send service updates, and provide technical support through your preferred channels.
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-dark-blue mb-3">Service Improvement</h3>
                  <p className="text-gray-700">
                    To analyze usage patterns, improve our services, and develop new cybersecurity solutions 
                    that meet evolving threats.
                  </p>
                </div>
              </div>
            </div>

            {/* Data Protection */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <Shield className="w-8 h-8 text-dark-blue mr-3" />
                <h2 className="text-3xl font-bold text-dark-blue font-poppins">Data Protection & Security</h2>
              </div>
              
              <div className="bg-blue-50 rounded-xl p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold text-dark-blue mb-4">Security Measures</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li>• SSL encryption for all data transmission</li>
                      <li>• Secure servers with limited access</li>
                      <li>• Regular security audits and updates</li>
                      <li>• Employee confidentiality agreements</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-dark-blue mb-4">Data Retention</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Information retained only as needed</li>
                      <li>• Secure deletion when no longer required</li>
                      <li>• Compliance with legal requirements</li>
                      <li>• Regular data cleanup procedures</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Your Rights */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <User className="w-8 h-8 text-dark-blue mr-3" />
                <h2 className="text-3xl font-bold text-dark-blue font-poppins">Your Rights & Choices</h2>
              </div>
              
              <div className="space-y-6">
                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-dark-blue mb-3">Access & Correction</h3>
                  <p className="text-gray-700">
                    You have the right to access, update, or correct your personal information at any time. 
                    Contact us to review or modify your data.
                  </p>
                </div>

                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-dark-blue mb-3">Data Portability</h3>
                  <p className="text-gray-700">
                    Request your data in a machine-readable format or transfer it to another service provider.
                  </p>
                </div>

                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-dark-blue mb-3">Opt-Out Options</h3>
                  <p className="text-gray-700">
                    You can opt out of marketing communications and choose how we contact you for service updates.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-dark-blue mb-6 font-poppins">Contact Us About Privacy</h2>
              <div className="bg-gray-50 rounded-xl p-8">
                <p className="text-lg text-gray-700 mb-6">
                  If you have questions about this Privacy Policy or how we handle your information, 
                  please contact our privacy team:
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

            {/* Policy Updates */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-dark-blue mb-6 font-poppins">Policy Updates</h2>
              <div className="bg-yellow-50 rounded-xl p-6">
                <p className="text-lg text-gray-700">
                  We may update this Privacy Policy periodically to reflect changes in our practices or legal requirements. 
                  We will notify you of significant changes through our website or direct communication.
                </p>
                <p className="text-gray-700 mt-4">
                  Last updated: January 2026
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
