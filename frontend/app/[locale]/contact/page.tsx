import { useTranslations } from 'next-intl';

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = useTranslations('contact');

  return (
    <div className="py-16 bg-gray-50 min-h-screen">
      <div className="container-custom">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('title')}
          </h1>
          <p className="text-xl text-gray-600">
            {t('getInTouch')}
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Information */}
            <div>
              <div className="bg-white rounded-xl shadow-md p-8 mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {t('contactInfo')}
                </h2>

                {/* Address */}
                <div className="mb-6">
                  <div className="flex items-start space-x-4 rtl:space-x-reverse">
                    <div className="bg-primary-100 p-3 rounded-full flex-shrink-0">
                      <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">{t('address')}</h3>
                      <p className="text-gray-600">{t('addressText')}</p>
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div className="mb-6">
                  <div className="flex items-start space-x-4 rtl:space-x-reverse">
                    <div className="bg-primary-100 p-3 rounded-full flex-shrink-0">
                      <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">{t('phone')}</h3>
                      <p className="text-gray-600">
                        <a href="tel:+970599116582" className="hover:text-primary-600 transition-colors">
                          +970 599 116 582
                        </a>
                      </p>
                      <p className="text-gray-600">
                        <a href="tel:+970923199816" className="hover:text-primary-600 transition-colors">
                          +970 923 19 9816
                        </a>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="mb-6">
                  <div className="flex items-start space-x-4 rtl:space-x-reverse">
                    <div className="bg-primary-100 p-3 rounded-full flex-shrink-0">
                      <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">{t('email')}</h3>
                      <p className="text-gray-600">
                        <a href="mailto:isaadtefelfalastini@gmail.com" className="hover:text-primary-600 transition-colors">
                          isaadtefelfalastini@gmail.com
                        </a>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Website */}
                <div className="mb-6">
                  <div className="flex items-start space-x-4 rtl:space-x-reverse">
                    <div className="bg-primary-100 p-3 rounded-full flex-shrink-0">
                      <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">{t('website')}</h3>
                      <p className="text-gray-600">
                        <a href="http://www.isaadtefelfalastini.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary-600 transition-colors">
                          www.isaadtefelfalastini.com
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-white rounded-xl shadow-md p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {t('followUs')}
                </h2>
                <div className="flex space-x-4 rtl:space-x-reverse">
                  <a
                    href="https://facebook.com/share/1Agb8p5Xji"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-primary-600 hover:bg-primary-700 text-white p-4 rounded-full transition-colors"
                    aria-label="Facebook"
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Map */}
            <div>
              <div className="bg-white rounded-xl shadow-md p-8 h-full">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {locale === 'ar' ? 'موقعنا' : 'Our Location'}
                </h2>
                <div className="aspect-video w-full rounded-lg overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3375.5!2d35.2!3d32.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzLCsDEyJzAwLjAiTiAzNcKwMTInMDAuMCJF!5e0!3m2!1sen!2s!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="AHPC Location"
                  />
                </div>
                <p className="text-sm text-gray-600 mt-4">
                  {t('addressText')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
