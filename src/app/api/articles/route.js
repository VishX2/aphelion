import { articles } from "@/data/articles";

export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const topic = searchParams.get("topic");

    const result = topic
        ? articles.filter((a) => a.topic.toLowerCase() === topic.toLowerCase())
        : articles;

    return Response.json(result);
}