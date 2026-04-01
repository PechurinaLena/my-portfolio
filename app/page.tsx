import { CollageCursor } from "@/components/collage/CollageCursor";
import { PaperParallax } from "@/components/collage/PaperParallax";
import { Nav } from "@/components/collage/Nav";
import { CollageHero } from "@/components/collage/CollageHero";
import { CollageAbout } from "@/components/collage/CollageAbout";
import { CollageProjects } from "@/components/collage/CollageProjects";
import { CollageContact } from "@/components/collage/CollageContact";
import { CollageFooter } from "@/components/collage/CollageFooter";

export default function Home() {
  return (
    <>
      <CollageCursor />
      <a
        href="#projects"
        className="sr-only left-48 top-3 z-10000 rounded-md bg-burgundy px-4 py-2 text-xs font-semibold text-white focus:not-sr-only focus:absolute focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-accent-red"
      >
        Skip to projects
      </a>
      <PaperParallax>
        <Nav />
        <main>
          <CollageHero />
          <CollageAbout />
          <CollageProjects />
          <CollageContact />
        </main>
        <CollageFooter />
      </PaperParallax>
    </>
  );
}
