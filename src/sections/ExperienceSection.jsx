import Section from "../components/common/Section";
import { EXPERIENCE } from "../data/portfolio";

function ExperienceSection() {
    return (
        <Section id="experience" title="Pengalaman">
            <ol className="border-l-2 border-line">
                {EXPERIENCE.map((item) => (
                    <li key={item.hash} className="relative pb-12 pl-7 last:pb-0">
                        <span aria-hidden="true" className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full bg-wall" />
                        <p className="text-sm font-semibold text-wall">{item.date}</p>
                        <h3 className="mt-1 text-xl font-bold sm:text-2xl">{item.title}</h3>
                        <p className="font-medium text-light">{item.org}</p>
                        <p className="mt-3 max-w-2xl leading-relaxed text-mist">{item.message}</p>
                    </li>
                ))}
            </ol>
        </Section>
    );
}

export default ExperienceSection;
