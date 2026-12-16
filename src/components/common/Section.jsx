// Judul di kolom kiri, isi di kolom kanan.
function Section({ id, title, children }) {
    return (
        <section id={id} className="scroll-mt-16 border-t border-line">
            <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[15rem_1fr] lg:gap-12">
                <h2 className="text-3xl font-bold tracking-tight text-wall sm:text-4xl lg:sticky lg:top-24 lg:self-start lg:text-3xl">
                    {title}
                </h2>
                <div className="min-w-0">{children}</div>
            </div>
        </section>
    );
}

export default Section;
