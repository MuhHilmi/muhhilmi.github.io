import { ArrowUpRight } from "lucide-react";
import Section from "../components/common/Section";
import ActionLink from "../components/common/ActionLink";
import { PROJECT } from "../data/portfolio";

const hasLink = (url) => Boolean(url) && url !== "#";

// Proyek yang bisa dicoba langsung ditampilkan lebih dulu.
const ORDERED = [...PROJECT].sort((a, b) => hasLink(b.demo) - hasLink(a.demo));

function ProjectSection() {
    return (
        <Section id="projects" title="Proyek">
            <ul className="divide-y divide-line">
                {ORDERED.map((project) => (
                    <li key={project.id} className="grid gap-4 py-8 first:pt-0 last:pb-0 md:grid-cols-[1fr_auto] md:gap-10">
                        <div>
                            <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
                                {project.title}
                            </h3>
                            <p className="mt-3 max-w-xl leading-relaxed text-mist">
                                {project.description}
                            </p>
                            <ul aria-label="Teknologi" className="mt-4 flex flex-wrap gap-2">
                                {project.stack.map((tech) => (
                                    <li key={tech} className="rounded bg-shade px-2.5 py-1 text-sm font-medium text-light">
                                        {tech}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="flex flex-wrap items-start gap-3 md:w-40 md:flex-col md:items-end">
                            {hasLink(project.demo) && (
                                <ActionLink href={project.demo} icon={ArrowUpRight} variant="primary" external>
                                    Coba demo
                                </ActionLink>
                            )}
                            {hasLink(project.repo) && (
                                <ActionLink href={project.repo} external>
                                    Lihat kode
                                </ActionLink>
                            )}
                        </div>
                    </li>
                ))}
            </ul>
        </Section>
    );
}

export default ProjectSection;
