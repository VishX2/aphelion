import Image from "next/image";
import Link from "next/link";

export default function ArticleCard({ article }) {
    return (
        <Link href={`/articles/${article.slug}`} className="group block">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image
            src={article.image}
            alt=""
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
        </div>
        <p className="mt-4 text-ember">{article.topic}</p>
        <h3 className="font-display text-2xl uppercase group-hover:text-butter">
            {article.title}
        </h3>
        <p className="mt-2 text-paper/70">{article.summary}</p>
        </Link>
    );
}