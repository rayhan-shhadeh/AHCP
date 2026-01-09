import { useTranslations } from 'next-intl';
import { getActivities, getArticles } from '@/lib/strapi';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ActivityCard from '@/components/ActivityCard';
import NewsCard from '@/components/NewsCard';
import { Link } from '@/i18n/routing';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = useTranslations();

  // Fetch latest activities and news
  const [activities, articles] = await Promise.all([
    getActivities(locale).catch(() => []),
    getArticles(locale).catch(() => []),
  ]);

  const latestActivities = activities.slice(0, 3);
  const latestNews = articles.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <HeroSection locale={locale} />

      {/* About Section */}
      <AboutSection locale={locale} />

      {/* Latest Activities Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">{t('activities.title')}</h2>
            <p className="section-subtitle">{t('activities.subtitle')}</p>
          </div>

          {latestActivities.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {latestActivities.map((activity) => (
                  <ActivityCard key={activity.id} activity={activity} locale={locale} />
                ))}
              </div>
              <div className="text-center mt-12">
                <Link href="/activities" className="btn-secondary">
                  {t('common.viewAll')}
                </Link>
              </div>
            </>
          ) : (
            <p className="text-center text-gray-500">{t('activities.noActivities')}</p>
          )}
        </div>
      </section>

      {/* Latest News Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">{t('news.latest')}</h2>
            <p className="section-subtitle">{t('news.subtitle')}</p>
          </div>

          {latestNews.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {latestNews.map((article) => (
                  <NewsCard key={article.id} article={article} locale={locale} />
                ))}
              </div>
              <div className="text-center mt-12">
                <Link href="/news" className="btn-secondary">
                  {t('common.viewAll')}
                </Link>
              </div>
            </>
          ) : (
            <p className="text-center text-gray-500">{t('news.noNews')}</p>
          )}
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {t('donate.title')}
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            {t('donate.description')}
          </p>
          <Link href="/donate" className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
            {t('common.donate')}
          </Link>
        </div>
      </section>
    </div>
  );
}
