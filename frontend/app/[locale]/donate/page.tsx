'use client';

import { useTranslations } from 'next-intl';
import { useEffect } from 'react';

export default function DonatePage() {
  const t = useTranslations('donate');
  const tCommon = useTranslations('common');

  useEffect(() => {
    // Load PayPal donate button script
    const script = document.createElement('script');
    script.src = 'https://www.paypalobjects.com/donate/sdk/donate-sdk.js';
    script.charset = 'UTF-8';
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className="py-16 bg-gray-50 min-h-screen">
      <div className="container-custom">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('title')}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('description')}
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Why Donate Section */}
          <div className="bg-white rounded-xl shadow-md p-8 mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
              {t('whyDonate')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-6">
                <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg mb-2">{t('reason1')}</h3>
              </div>
              <div className="text-center p-6">
                <div className="bg-secondary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg mb-2">{t('reason2')}</h3>
              </div>
              <div className="text-center p-6">
                <div className="bg-trust-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-trust-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg mb-2">{t('reason3')}</h3>
              </div>
            </div>
          </div>

          {/* PayPal Donate Button */}
          <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl shadow-md p-8 mb-8 text-center border-2 border-primary-200">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {t('donateNow')}
            </h2>
            <p className="text-gray-700 mb-6">
              {tCommon('donate')}
            </p>

            {/* PayPal Donate Button Container */}
            <div className="flex justify-center">
              {process.env.NEXT_PUBLIC_PAYPAL_DONATE_BUTTON_ID ? (
                <div id="paypal-donate-button-container"></div>
              ) : (
                <div className="bg-white rounded-lg p-6 max-w-md">
                  <p className="text-gray-600 mb-4">
                    PayPal donation button will appear here once configured.
                  </p>
                  <p className="text-sm text-gray-500">
                    To enable PayPal donations, add your PayPal button ID to the .env file:
                    <br />
                    <code className="bg-gray-100 px-2 py-1 rounded mt-2 inline-block">
                      NEXT_PUBLIC_PAYPAL_DONATE_BUTTON_ID=your_button_id
                    </code>
                  </p>
                </div>
              )}
            </div>

            {/* Alternative: Manual PayPal Link */}
            <div className="mt-6">
              <a
                href="https://www.paypal.com/donate"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center space-x-2 rtl:space-x-reverse"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944 3.72a.77.77 0 0 1 .76-.653h8.538c3.036 0 4.972 1.536 5.156 4.096.057.766-.03 1.496-.262 2.17-.812 2.36-2.683 3.74-5.525 3.74H9.763l-.826 5.264zm4.537-13.927H7.39l-2.082 13.253h4.224l1.583-10.086h2.665c1.633 0 2.858-.774 3.26-2.061.098-.315.15-.654.15-1.006 0-1.634-1.05-2.1-3.577-2.1z"/>
                </svg>
                <span>{t('donateNow')}</span>
              </a>
            </div>
          </div>

          {/* Other Ways to Help */}
          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
              {t('otherWays')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border-2 border-gray-200 rounded-lg p-6 hover:border-primary-500 transition-colors">
                <div className="flex items-center mb-4">
                  <div className="bg-primary-100 p-3 rounded-full mr-4 rtl:ml-4 rtl:mr-0">
                    <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{t('volunteer')}</h3>
                </div>
                <p className="text-gray-600">
                  Join our team of volunteers and help make a direct impact on the lives of children.
                </p>
              </div>

              <div className="border-2 border-gray-200 rounded-lg p-6 hover:border-primary-500 transition-colors">
                <div className="flex items-center mb-4">
                  <div className="bg-primary-100 p-3 rounded-full mr-4 rtl:ml-4 rtl:mr-0">
                    <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{t('share')}</h3>
                </div>
                <p className="text-gray-600">
                  Spread the word about our mission and help us reach more supporters.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
