import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import Image from 'next/image';

export default function Footer({ locale }: { locale: string }) {
  const t = useTranslations();
  const isArabic = locale === 'ar';

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <div className="flex items-center space-x-3 rtl:space-x-reverse mb-4">
              <div className="relative w-12 h-12">
                <Image
                  src="/logo.png"
                  alt="AHPC Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <h3 className="text-lg font-bold">
                {isArabic ? 'AHPC' : 'AHPC'}
              </h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              {t('hero.subtitle')}
            </p>
            <p className="text-gray-500 text-xs mt-2">
              {t('footer.license')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-primary-400 transition-colors text-sm">
                  {t('common.home')}
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-primary-400 transition-colors text-sm">
                  {t('common.about')}
                </Link>
              </li>
              <li>
                <Link href="/activities" className="text-gray-400 hover:text-primary-400 transition-colors text-sm">
                  {t('common.activities')}
                </Link>
              </li>
              <li>
                <Link href="/news" className="text-gray-400 hover:text-primary-400 transition-colors text-sm">
                  {t('common.news')}
                </Link>
              </li>
              <li>
                <Link href="/donate" className="text-gray-400 hover:text-primary-400 transition-colors text-sm">
                  {t('common.donate')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">{t('footer.contactInfo')}</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2 rtl:space-x-reverse">
                <svg className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-gray-400">
                  {t('contact.addressText')}
                </span>
              </li>
              <li className="flex items-center space-x-2 rtl:space-x-reverse">
                <svg className="w-5 h-5 text-primary-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+970599116582" className="text-gray-400 hover:text-primary-400 transition-colors">
                  +970 599 116 582
                </a>
              </li>
              <li className="flex items-center space-x-2 rtl:space-x-reverse">
                <svg className="w-5 h-5 text-primary-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:isaadtefelfalastini@gmail.com" className="text-gray-400 hover:text-primary-400 transition-colors">
                  isaadtefelfalastini@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-bold mb-4">{t('footer.followUs')}</h3>
            <div className="flex space-x-4 rtl:space-x-reverse">
              <a
                href="https://facebook.com/share/1Agb8p5Xji"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 hover:bg-primary-600 p-3 rounded-full transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="http://www.isaadtefelfalastini.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 hover:bg-primary-600 p-3 rounded-full transition-colors"
                aria-label="Website"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </a>
            </div>
            <div className="mt-6">
              <Link href="/donate" className="btn-primary inline-block w-full text-center">
                {t('common.donate')}
              </Link>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} {isArabic ? 'جمعية إسعاد الطفل الفلسطيني' : 'AHPC'}. {t('footer.allRightsReserved')}.
          </p>
        </div>
      </div>
    </footer>
  );
}
