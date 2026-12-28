import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative flex min-h-[80vh] items-end overflow-hidden">
        <Image
            src="/hero.jpg"
            alt="A view of deep space"
            fill
            preload
            sizes="100vw"
            className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/60 to-transparent" />

        <div className="relative mx-auto w-full max-w-6xl px-6 pb-16">
            <h1 className="max-w-3xl font-display text-5xl uppercase leading-tight md:text-8xl">
            The quest to find <span className="text-butter">the edge</span> of the Solar System
            </h1>
            <p className="mt-4 max-w-xl text-xl">
            What lies where the Sun&apos;s influence fades and interstellar space begins?
            </p>
        </div>
        </section>
    );
}