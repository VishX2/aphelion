export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="mt-20 border-t border-paper/15">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-6 py-10">
            <div>
            <p className="font-display text-2xl uppercase text-butter">Aphelion</p>
            <p className="mt-2 text-paper/70">Science stories from the edge.</p>
            </div>
            <p className="self-end text-paper/70">&copy; {year} Aphelion</p>
        </div>
        </footer>
    );
}