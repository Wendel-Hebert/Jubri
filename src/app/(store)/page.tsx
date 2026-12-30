import { BestSellers } from "@/components/store/best-sellers";
import { Hero } from "@/components/store/hero";
import { Intro } from "@/components/store/intro";
import { Showcase } from "@/components/store/showcase";

export default function Home() {
  return (
    <>
      <Intro />
      <h1 className="sr-only">JuBri, roupas fitness femininas</h1>
      <Hero />
      <Showcase />
      <BestSellers />
    </>
  );
}
