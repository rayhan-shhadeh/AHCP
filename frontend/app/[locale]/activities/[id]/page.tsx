import { notFound } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { getActivity, getActivities, getStrapiMedia } from '@/lib/strapi';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import BlocksRenderer from '@/components/BlocksRenderer';

export async function generateStaticParams() {
  const activities = await getActivities('ar').catch(() => []);
  return activities.map((activity) => ({
    id: activity.documentId,
  }));
}

export default async function ActivityDetailPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  const t = useTranslations();

  const activity = await getActivity(id, locale);

  if (!activity) {
    notFound();
  }

  const date = new Date(activity.date).toLocaleDateString(locale === 'ar' ? 'ar-SA' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="py-16 bg-gray-50 min-h-screen">
      <article className="container-custom max-w-4xl">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center space-x-2 rtl:space-x-reverse text-sm text-gray-600">
          <Link href="/" className="hover:text-primary-600">
            {t('common.home')}
          </Link>
          <span>/</span>
          <Link href="/activities" className="hover:text-primary-600">
            {t('common.activities')}
          </Link>
          <span>/</span>
          <span className="text-gray-900">{activity.title}</span>
        </nav>

        {/* Header */}
        <header className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {activity.title}
          </h1>
          <div className="flex items-center space-x-4 rtl:space-x-reverse text-gray-600">
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span>{date}</span>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        {activity.images && activity.images.length > 0 && (
          <div className="relative h-96 md:h-[500px] mb-8 rounded-xl overflow-hidden">
            <Image
              src={getStrapiMedia(activity.images[0].url)}
              alt={activity.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        {/* Content */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-8">
          <div className="prose prose-lg max-w-none">
            <BlocksRenderer content={activity.description} />
          </div>
        </div>

        {/* Image Gallery */}
        {activity.images && activity.images.length > 1 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {t('activities.gallery')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {activity.images.slice(1).map((image, index) => (
                <div key={image.id} className="relative h-64 rounded-lg overflow-hidden group">
                  <Image
                    src={getStrapiMedia(image.url)}
                    alt={`${activity.title} - Image ${index + 2}`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Back Button */}
        <div className="text-center">
          <Link href="/activities" className="btn-secondary inline-flex items-center space-x-2 rtl:space-x-reverse">
            <svg className="w-5 h-5 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>{t('common.backToHome')}</span>
          </Link>
        </div>
      </article>
    </div>
  );
}
