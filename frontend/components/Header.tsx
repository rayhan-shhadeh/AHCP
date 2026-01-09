'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/routing';
import LanguageSwitcher from './LanguageSwitcher';
import Image from 'next/image';

export default function Header({ locale }: { locale: string }) {
  const t = useTranslations('common');
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: t('home'), href: '/' },
    { name: t('about'), href: '/about' },
    { name: t('activities'), href: '/activities' },
    { name: t('news'), href: '/news' },
    { name: t('contact'), href: '/contact' },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="container-custom py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
            <div className="relative w-16 h-16">
              <Image
                src="/logo.png"
                alt="AHPC Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className={locale === 'ar' ? 'text-right' : 'text-left'}>
              <h1 className="text-lg font-bold text-primary-700 leading-tight">
                {locale === 'ar' ? 'جمعية إسعاد الطفل الفلسطيني' : 'AHPC'}
              </h1>
              <p className="text-xs text-gray-600">
                {locale === 'ar' ? 'مؤسسة خيرية غير ربحية' : 'Non-profit Organization'}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8 rtl:space-x-reverse">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-primary-600 ${
                  isActive(item.href)
                    ? 'text-primary-600 border-b-2 border-primary-600 pb-1'
                    : 'text-gray-700'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <LanguageSwitcher locale={locale} />
            <Link href="/donate" className="btn-primary text-sm py-2 px-4">
              {t('donate')}
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center space-x-4 rtl:space-x-reverse lg:hidden">
            <LanguageSwitcher locale={locale} />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-700 hover:text-primary-600 focus:outline-none"
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {mobileMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
            <div className="flex flex-col space-y-3">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-base font-medium transition-colors hover:text-primary-600 ${
                    isActive(item.href) ? 'text-primary-600' : 'text-gray-700'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href="/donate"
                className="btn-primary text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('donate')}
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
