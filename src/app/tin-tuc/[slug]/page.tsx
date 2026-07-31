import Image from 'next/image';
import Link from 'next/link';
import { newsArticles } from '@/data/news';
import { notFound } from 'next/navigation';

export default async function NewsDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = newsArticles.find((item) => item.slug === slug);

  if (!article) return notFound();

  const related = newsArticles.filter((item) => item.id !== article.id).slice(0, 3);
  const paragraphs = article.content.split('\n\n').filter(Boolean);

  return (
    <div>
      <section className="relative bg-dark-pattern py-16">
        <div className="container-custom">
          <Link href="/tin-tuc" className="inline-flex items-center gap-1 text-sm text-white/80 hover:text-gold-light">
            ← Tin tức
          </Link>
          <h1 className="mt-4 max-w-3xl text-3xl font-extrabold text-white md:text-4xl">{article.title}</h1>
          <div className="mt-3 flex items-center gap-2 text-sm text-white/70">
            <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold">{article.category}</span>
            <time dateTime={article.date}>{new Date(article.date).toLocaleDateString('vi-VN')}</time>
            {article.author && <span aria-hidden>·</span>}
            {article.author && <span>{article.author}</span>}
          </div>
        </div>
      </section>

      <section className="bg-pattern py-10">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <article className="lg:col-span-2 overflow-hidden rounded-2xl card-warm p-6 md:p-8">
              <div className="relative aspect-video overflow-hidden rounded-xl">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 66vw, 100vw"
                />
              </div>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-ink/85">
                {paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </article>

            <aside className="space-y-6">
              <div className="rounded-2xl card-warm p-5">
                <h4 className="font-semibold text-ink">Bài viết liên quan</h4>
                <ul className="mt-4 space-y-4">
                  {related.map((item) => (
                    <li key={item.id}>
                      <Link
                        href={`/tin-tuc/${item.slug}`}
                        className="block text-sm font-semibold text-primary hover:underline"
                      >
                        {item.title}
                      </Link>
                      <time dateTime={item.date} className="text-xs text-muted">
                        {new Date(item.date).toLocaleDateString('vi-VN')}
                      </time>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
