import { Mail, Download } from "lucide-react";

import ActionLink from "../common/ActionLink";
import { PROFILE } from "../../data/portfolio";

function Hero() {
    return (
        <section id="top" className="on-wall wall floor light-on relative isolate flex scroll-mt-16 flex-col overflow-hidden text-floor lg:min-h-[min(46rem,calc(100svh-4rem))] lg:justify-end">
            <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pt-12 sm:px-8 lg:my-auto lg:py-20">
                <div className="lg:max-w-[36rem]">
                    <h1 className="text-[clamp(3rem,13vw,6.5rem)] font-extrabold leading-[.92] tracking-tight lg:text-[5.75rem]">
                        {PROFILE.name}
                    </h1>
                    <p className="mt-6 text-xl font-semibold sm:text-2xl">
                        {PROFILE.role} di {PROFILE.location}
                    </p>
                    <p className="mt-3 max-w-md text-base font-medium leading-relaxed">
                        Saya membangun aplikasi web dengan Laravel dan React, dari database sampai tampilan.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <ActionLink href={`mailto:${PROFILE.email}`} icon={Mail} variant="dark">
                            Hubungi saya
                        </ActionLink>
                        <ActionLink href={PROFILE.cvUrl} icon={Download} variant="darkOutline" download>
                            Unduh CV
                        </ActionLink>
                    </div>
                </div>
            </div>
            <img
                src={PROFILE.photo}
                alt={`Foto ${PROFILE.name} duduk bersandar di dinding hijau`}
                className="photo-fade -mt-6 aspect-[1/.95] w-full max-w-2xl self-center object-cover object-bottom lg:absolute lg:bottom-0 lg:right-0 lg:mt-0 lg:aspect-square lg:h-full lg:w-auto lg:max-w-[62%]"
            />
        </section>
    );
}

export default Hero;
