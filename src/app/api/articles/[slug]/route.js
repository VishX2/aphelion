import { articles } from "@/data/articles";

export async function GET(request, { params }) {
    const { slug } = await params;
    const article = articles.find((a) => a.slug === slug);

    if (!article) {
        return Response.json({ error: "Article not found" }, { status: 404 });
    }

    return Response.json(article);
}