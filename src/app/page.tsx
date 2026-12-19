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
import PujoDays from "@/components/PujoDays";
import { Toran, LakshmiPa } from "@/components/PujaIcons";

export default function Home() {
  return (
    <>
    <Intro />
    <PageShell overlay>
      <Hero />
      <Marquee />
      <Toran />
      <Reveal><Categories /></Reveal>
      <PujaLamps />
      <Reveal><BestSellers /></Reveal>
      <LakshmiPa className="mx-auto mt-10 h-7 w-full max-w-[560px]" />
      <Reveal><PujoDays /></Reveal>
      <Reveal><Promos /></Reveal>
      <PujaCountdown />
      <Reveal><Newsletter /></Reveal>
      <PujaBand />
    </PageShell>
    </>
  );
}
