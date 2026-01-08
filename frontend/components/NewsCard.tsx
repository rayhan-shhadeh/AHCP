import { Article, getStrapiMedia } from '@/lib/strapi';
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

export default function NewsCard({
  article,
  locale,
}: {
  article: Article;
  locale: string;
}) {
  const t = useTranslations('common');
  const date = new Date(article.date).toLocaleDateString(locale === 'ar' ? 'ar-SA' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const imageUrl = article.images
    ? getStrapiMedia(article.images.url)
    : '/placeholder.jpg';

  return (
    <Link href={`/news/${article.documentId}`} className="card group block">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={imageUrl}
          alt={article.title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      <div className="p-6">
        <div className="text-sm text-gray-500 mb-2">{date}</div>
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors line-clamp-2">
          {article.title}
        </h3>
        <p className="text-gray-600 mb-4 line-clamp-3">
          {article.content?.[0]?.children?.[0]?.text || ''}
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
