import { getArticles } from "@/lib/articles";
import ArticleCard from "./ArticleCard";

export default async function LatestArticles() {
    const articles = await getArticles();

    return (
        <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="mb-10 font-display text-4xl uppercase">Latest stories</h2>
        <div className="grid gap-10 md:grid-cols-3">
            {articles.map((article, index) => (
            <ArticleCard key={article.slug} article={article} featured={index === 0} />
            ))}
        </div>
        </section>
    );
}