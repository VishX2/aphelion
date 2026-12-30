import Image from "next/image";
import Link from "next/link";

export default function ArticleCard({ article, featured = false }) {
    return (
        <Link
        href={`/articles/${article.slug}`}
        className={`group block ${featured ? "md:col-span-2 md:row-span-2" : ""}`}
        >
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
            src={article.image}
            alt=""
            fill
            sizes={featured ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
        </div>
        <p className="mt-4 text-sm uppercase tracking-widest text-ember">{article.topic}</p>
        <h3 className={`mt-1 font-display uppercase group-hover:text-butter ${featured ? "text-5xl" : "text-2xl"}`}>
            {article.title}
        </h3>
        <p className={`mt-2 text-paper/70 ${featured ? "text-xl" : ""}`}>{article.summary}</p>
        </Link>
    );
}