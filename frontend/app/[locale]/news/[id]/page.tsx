import { notFound } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { getArticle, getArticles, getStrapiMedia } from '@/lib/strapi';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import BlocksRenderer from '@/components/BlocksRenderer';

export async function generateStaticParams() {
  const articles = await getArticles('ar').catch(() => []);
  return articles.map((article) => ({
    id: article.documentId,
  }));
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  const t = useTranslations();

  const article = await getArticle(id, locale);

  if (!article) {
    notFound();
  }

  const date = new Date(article.date).toLocaleDateString(locale === 'ar' ? 'ar-SA' : 'en-US', {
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
          <Link href="/news" className="hover:text-primary-600">
            {t('common.news')}
          </Link>
          <span>/</span>
          <span className="text-gray-900">{article.title}</span>
        </nav>

        {/* Header */}
        <header className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {article.title}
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
        {article.images && (
          <div className="relative h-96 md:h-[500px] mb-8 rounded-xl overflow-hidden">
            <Image
              src={getStrapiMedia(article.images.url)}
              alt={article.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        {/* Content */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-8">
          <div className="prose prose-lg max-w-none">
            <BlocksRenderer content={article.content} />
          </div>
        </div>

        {/* Back Button */}
        <div className="text-center">
          <Link href="/news" className="btn-secondary inline-flex items-center space-x-2 rtl:space-x-reverse">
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
