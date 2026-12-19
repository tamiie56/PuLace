import PageShell from "@/components/PageShell";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import BestSellers from "@/components/BestSellers";
import Promos from "@/components/Promos";
import Newsletter from "@/components/Newsletter";
import Marquee from "@/components/Marquee";
import PujaLamps from "@/components/PujaLamps";
import PujaBand from "@/components/PujaBand";
import Reveal from "@/components/Reveal";
import PujaCountdown from "@/components/PujaCountdown";
import Intro from "@/components/Intro";

export default function Home() {
  return (
    <>
    <Intro />
    <PageShell overlay>
      <Hero />
      <Marquee />
      <Reveal><Categories /></Reveal>
      <PujaLamps />
      <Reveal><BestSellers /></Reveal>
      <Reveal><Promos /></Reveal>
      <PujaCountdown />
      <Reveal><Newsletter /></Reveal>
      <PujaBand />
    </PageShell>
    </>
  );
}
