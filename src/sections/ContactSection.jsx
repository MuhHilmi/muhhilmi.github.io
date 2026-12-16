import { Mail, Download, FileText } from "lucide-react";
import ActionLink from "../components/common/ActionLink";
import { PROFILE } from "../data/portfolio";

function ContactSection() {
    return (
        <section id="contact" className="on-wall wall scroll-mt-16 text-floor">
            <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
                <h2 className="max-w-3xl text-5xl font-extrabold leading-none tracking-tight sm:text-7xl">
                    Punya proyek menarik?
                </h2>
                <p className="mt-6 max-w-lg text-lg font-medium">
                    Saya terbuka untuk proyek baru, kolaborasi, atau sekadar ngobrol soal teknologi.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                    <ActionLink href={`mailto:${PROFILE.email}`} icon={Mail} variant="dark">
                        {PROFILE.email}
                    </ActionLink>
                    <ActionLink href={PROFILE.cvUrl} icon={Download} variant="darkOutline" download>
                        Unduh CV
                    </ActionLink>
                    <ActionLink href={PROFILE.portfolioPdfUrl} icon={FileText} variant="darkOutline" download>
                        Unduh portofolio (PDF)
                    </ActionLink>
                </div>
                <div className="mt-10 flex gap-6 font-semibold underline underline-offset-4">
                    <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                    <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                </div>
            </div>
        </section>
    );
}

export default ContactSection;
