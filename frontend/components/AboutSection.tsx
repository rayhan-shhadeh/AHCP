import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';

export default function AboutSection({ locale }: { locale: string }) {
  const t = useTranslations('about');

  return (
    <section className="py-16 bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <h2 className="section-title">{t('title')}</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              {t('description')}
            </p>

            <div className="space-y-4 mb-8">
              {/* Mission */}
              <div className="border-l-4 border-primary-500 pl-4">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {t('mission')}
                </h3>
                <p className="text-gray-600">
                  {t('missionText')}
                </p>
              </div>

              {/* Vision */}
              <div className="border-l-4 border-secondary-500 pl-4">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {t('vision')}
                </h3>
                <p className="text-gray-600">
                  {t('visionText')}
                </p>
              </div>
            </div>

            <Link href="/about" className="btn-secondary">
              {useTranslations('common')('learnMore')}
            </Link>
          </div>

          {/* Image/Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            <div className="card p-6 text-center transform hover:scale-105 transition-transform">
              <div className="text-4xl font-bold text-primary-600 mb-2">500+</div>
              <div className="text-gray-600">{locale === 'ar' ? 'طفل مستفيد' : 'Children Served'}</div>
            </div>
            <div className="card p-6 text-center transform hover:scale-105 transition-transform">
              <div className="text-4xl font-bold text-secondary-600 mb-2">50+</div>
              <div className="text-gray-600">{locale === 'ar' ? 'نشاط سنوي' : 'Annual Activities'}</div>
            </div>
            <div className="card p-6 text-center transform hover:scale-105 transition-transform">
              <div className="text-4xl font-bold text-trust-600 mb-2">10+</div>
              <div className="text-gray-600">{locale === 'ar' ? 'سنوات خبرة' : 'Years of Experience'}</div>
            </div>
            <div className="card p-6 text-center transform hover:scale-105 transition-transform">
              <div className="text-4xl font-bold text-primary-600 mb-2">100+</div>
              <div className="text-gray-600">{locale === 'ar' ? 'متطوع' : 'Volunteers'}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
