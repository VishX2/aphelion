import { getArticle } from "@/lib/articles";

export async function GET(request, { params }) {
    const { slug } = await params;
    const article = await getArticle(slug)

    if (!article) {
        return Response.json({ error: "Article not found" }, { status: 404 });
    }

    return Response.json(article);
}