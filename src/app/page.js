import Image from "next/image";
import Hero from "@/components/Hero";
import LatestArticles from "@/components/LatestArticles";
import NewsletterForm from "@/components/NewsletterForm";

export const revalidate = 60;

export default function Home() {
  return (
    <main>
      <Hero/>
        <LatestArticles />
        <NewsletterForm />
    </main>
  );
}
