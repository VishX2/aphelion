import Image from "next/image";
import { notFound } from "next/navigation";
import { getArticle } from "@/lib/articles";

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const article = await getArticle(slug);

    if (!article) return { title: "Not found" };
    return { title: `${article.title} | Aphelion`, description: article.summary };
    }

    export default async function ArticlePage({ params }) {
    const { slug } = await params;
    const article = await getArticle(slug);

    if (!article) notFound();

    return (
        <article className="mx-auto max-w-3xl px-6 py-16">
        <p className="text-ember">{article.topic}</p>
        <h1 className="font-display text-5xl uppercase leading-tight">{article.title}</h1>
        <p className="mt-4 text-xl text-paper/70">{article.summary}</p>

        <div className="relative my-10 aspect-video overflow-hidden rounded-lg">
            <Image
            src={article.image}
            alt=""
            fill
            sizes="(min-width: 768px) 768px, 100vw"
            className="object-cover"
            />
        </div>

        {article.video && (
            <iframe
                src={`https://www.youtube-nocookie.com/embed/${article.video}`}
                title={`Video: ${article.title}`}
                allow="encrypted-media; picture-in-picture"
                allowFullScreen
                className="my-10 aspect-video w-full rounded-lg"
            />
            )}

            {article.gallery && (
            <div className="my-10 grid gap-6 sm:grid-cols-2">
                {article.gallery.map((photo) => (
                <figure key={photo.src}>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                    <Image src={photo.src} alt={photo.caption} fill sizes="(min-width: 640px) 384px, 100vw" className="object-cover" />
                    </div>
                    <figcaption className="mt-2 text-paper/70">{photo.caption}</figcaption>
                </figure>
                ))}
            </div>
)}
        </article>
    );
}