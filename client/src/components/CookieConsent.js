import React, { useState, useEffect } from 'react';

const CookieConsent = () => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie_consent');
    if (consent === null) {
      setShowBanner(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie_consent', 'accepted');
    setShowBanner(false);
    // Here you might want to re-initialize analytics scripts if they were blocked
    // For Google Analytics, gtag('config', 'YOUR_GA_MEASUREMENT_ID'); would be called again
    // or ensure it's already running if it was placed before the consent check.
  };

  const handleDecline = () => {
    localStorage.setItem('cookie_consent', 'declined');
    setShowBanner(false);
    // If you have analytics scripts, you would disable them here.
    // For Google Analytics, you might use gtag('consent', 'update', { 'analytics_storage': 'denied' });
  };

  if (!showBanner) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-800 text-white p-4 flex flex-col md:flex-row items-center justify-between z-50 shadow-lg">
      <p className="text-sm text-center md:text-left mb-3 md:mb-0">
        We use cookies to ensure you get the best experience on our website. By continuing to use this site, you agree to our use of cookies. For more information, please see our <a href="/privacy-policy" className="underline hover:text-blue-300">Privacy Policy</a>.
      </p>
      <div className="flex space-x-4">
        <button
          onClick={handleAccept}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition-colors duration-200"
        >
          Accept
        </button>
        <button
          onClick={handleDecline}
          className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded transition-colors duration-200"
        >
          Decline
        </button>
      </div>
    </div>
  );
};

export default CookieConsent;
