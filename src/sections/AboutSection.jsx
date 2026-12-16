import Section from "../components/common/Section";
import { PROFILE } from "../data/portfolio";

function AboutSection() {
    return (
        <Section id="about" title="Tentang">
            <p className="max-w-3xl font-display text-2xl font-medium leading-snug sm:text-3xl">
                Saya percaya kode yang baik adalah kode yang mudah dibaca dan dipelihara.
            </p>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
                {PROFILE.bio}
            </p>
        </Section>
    );
}

export default AboutSection;
