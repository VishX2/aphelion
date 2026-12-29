import { getArticle } from "@/lib/articles";

export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const topic = searchParams.get("topic");

    const result = await getArticles(topic);
    return Response.json(result);
}