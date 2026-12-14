import { ArrowDown } from "lucide-react";

import { Carousel } from "./carousel";

export const Hero = () => (
  <section id="accueil" aria-labelledby="titre-accueil" className="shell scroll-mt-40 pt-4 md:pt-8">
    <div className="relative isolate grid items-center gap-7 overflow-hidden rounded-[28px] border border-line bg-panel p-3 pt-8 md:grid-cols-2 md:gap-4 md:pt-3 lg:grid-cols-[1fr_1.08fr] lg:gap-6 lg:rounded-[36px] lg:p-5">
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-[30%] -z-10 hidden size-[46rem] -translate-y-1/2 rounded-full border-[3.5rem] border-white/[0.028] lg:block"
      />
      <div className="px-3 sm:px-6 md:py-8 md:pr-0 lg:py-14 lg:pr-0 lg:pl-11">
        <p className="mb-4 flex items-center gap-3 text-sm font-semibold text-lime lg:mb-6">
          <span aria-hidden="true" className="h-px w-7 bg-lime" />
          La sélection ODS
        </p>
        <h1
          id="titre-accueil"
          className="text-[2.2rem] min-[360px]:text-[2.5rem] sm:text-[3.5rem] md:text-[2.5rem] lg:text-[3.5rem] xl:text-[4.25rem] leading-[1.02] font-extrabold tracking-[-0.04em]"
        >
          Ton prochain <span className="text-lime">favori t’attend.</span>
        </h1>
        <p className="mt-4 max-w-[42ch] text-base leading-relaxed text-pretty text-mist lg:mt-6 lg:text-lg">
          Des modèles soigneusement sélectionnés, des saveurs variées et une commande qui se fait en
          quelques clics.
        </p>
        <a
          href="#catalogue"
          className="group mt-6 inline-flex h-13 items-center gap-2.5 rounded-2xl bg-lime px-5 font-semibold whitespace-nowrap text-ink sm:px-6 transition-[background-color,transform] duration-200 ease-out-quint hover:bg-lime-bright active:scale-[0.97] lg:mt-9"
        >
          Découvrir la sélection
          <ArrowDown
            aria-hidden="true"
            className="size-5 transition-transform duration-300 ease-out-quint group-hover:translate-y-0.5"
          />
        </a>
      </div>
      <Carousel />
    </div>
  </section>
);
