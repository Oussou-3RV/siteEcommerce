import { Benefits } from "@/components/benefits";
import { Catalogue } from "@/components/catalogue";
import { Hero } from "@/components/hero";
import { Infos } from "@/components/infos";

const HomePage = () => (
  <main id="contenu">
    <Hero />
    <Benefits />
    <Catalogue />
    <Infos />
  </main>
);

export default HomePage;
