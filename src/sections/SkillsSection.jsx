import Section from "../components/common/Section";
import { SKILLS } from "../data/portfolio";

const CATEGORY = { frontend: "Frontend", backend: "Backend", tools: "Perkakas" };
const NAME = {
    react: "React",
    tailwindcss: "Tailwind CSS",
    "next.js": "Next.js",
    express: "Express",
    laravel: "Laravel",
    git: "Git",
    vitest: "Vitest",
    figma: "Figma",
};

function SkillsSection() {
    return (
        <Section id="skills" title="Keahlian">
            <div className="grid gap-10 sm:grid-cols-3">
                {Object.entries(SKILLS).map(([category, items]) => (
                    <div key={category}>
                        <h3 className="border-b-2 border-wall pb-3 text-lg font-bold">
                            {CATEGORY[category] ?? category}
                        </h3>
                        <ul className="mt-4 space-y-2 text-xl text-light">
                            {items.map((item) => (
                                <li key={item.name}>{NAME[item.name] ?? item.name}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </Section>
    );
}

export default SkillsSection;
