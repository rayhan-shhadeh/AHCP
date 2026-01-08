import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = useTranslations('about');
  const tCommon = useTranslations('common');

  return (
    <div className="py-16 bg-gray-50 min-h-screen">
      <div className="container-custom">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('title')}
          </h1>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          {/* Description */}
          <div className="bg-white rounded-xl shadow-md p-8 mb-8">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              {t('description')}
            </p>
          </div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Mission */}
            <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl p-8 border-t-4 border-primary-600">
              <div className="flex items-center mb-4">
                <div className="bg-primary-600 p-3 rounded-full mr-4 rtl:ml-4 rtl:mr-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900">{t('mission')}</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                {t('missionText')}
              </p>
            </div>

            {/* Vision */}
            <div className="bg-gradient-to-br from-secondary-50 to-secondary-100 rounded-xl p-8 border-t-4 border-secondary-600">
              <div className="flex items-center mb-4">
                <div className="bg-secondary-600 p-3 rounded-full mr-4 rtl:ml-4 rtl:mr-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900">{t('vision')}</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                {t('visionText')}
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="bg-white rounded-xl shadow-md p-8 mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              {locale === 'ar' ? 'إنجازاتنا' : 'Our Achievements'}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary-600 mb-2">500+</div>
                <div className="text-gray-600">{locale === 'ar' ? 'طفل مستفيد' : 'Children Served'}</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-secondary-600 mb-2">50+</div>
                <div className="text-gray-600">{locale === 'ar' ? 'نشاط سنوي' : 'Annual Activities'}</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-trust-600 mb-2">10+</div>
                <div className="text-gray-600">{locale === 'ar' ? 'سنوات خبرة' : 'Years of Experience'}</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary-600 mb-2">100+</div>
                <div className="text-gray-600">{locale === 'ar' ? 'متطوع' : 'Volunteers'}</div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl p-8 text-white text-center">
            <h2 className="text-3xl font-bold mb-4">
              {locale === 'ar' ? 'انضم إلينا في مهمتنا' : 'Join Us in Our Mission'}
            </h2>
            <p className="text-lg mb-6">
              {locale === 'ar'
                ? 'ساعدنا في إحداث فرق في حياة الأطفال الأيتام'
                : 'Help us make a difference in the lives of orphan children'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/donate" className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
                {tCommon('donate')}
              </Link>
              <Link href="/contact" className="btn-secondary border-white text-white hover:bg-white/10">
                {tCommon('contact')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
