import { Activity, getStrapiMedia } from '@/lib/strapi';
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

export default function ActivityCard({
  activity,
  locale,
}: {
  activity: Activity;
  locale: string;
}) {
  const t = useTranslations('common');
  const date = new Date(activity.date).toLocaleDateString(locale === 'ar' ? 'ar-SA' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const imageUrl = activity.images?.[0]
    ? getStrapiMedia(activity.images[0].url)
    : '/placeholder.jpg';

  return (
    <Link href={`/activities/${activity.documentId}`} className="card group block">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={imageUrl}
          alt={activity.title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-semibold text-primary-600">
          {date}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors line-clamp-2">
          {activity.title}
        </h3>
        <p className="text-gray-600 mb-4 line-clamp-3">
          {activity.description?.[0]?.children?.[0]?.text || ''}
        </p>
        <div className="flex items-center text-primary-600 font-semibold group-hover:translate-x-2 rtl:group-hover:-translate-x-2 transition-transform">
          <span>{t('readMore')}</span>
          <svg
            className="w-5 h-5 ml-2 rtl:mr-2 rtl:ml-0 rtl:rotate-180"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </div>
      </div>
    </Link>
  );
}
