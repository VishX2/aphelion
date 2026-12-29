import { notFound } from "next/navigation";
import { getArticles } from "@/lib/articles";
import ArticleCard from "@/components/ArticleCard";

const topics = ["physics", "biology", "space"];

export default async function TopicPage({ params }) {
    const { topic } = await params;

    if (!topics.includes(topic)) notFound();

    const matches = await getArticles(topic);

    return (
        <main className="mx-auto max-w-6xl px-6 py-16">
        <h1 className="mb-10 font-display text-6xl uppercase text-butter">{topic}</h1>

        <div className="grid gap-10 md:grid-cols-3">
            {matches.map((article) => (
            <ArticleCard key={article.slug} article={article} />
            ))}
        </div>
        </main>
    );
}