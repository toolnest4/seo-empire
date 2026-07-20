import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Trending from "@/components/Trending";
import Categories from "@/components/Categories";
import WhyToolNest from "@/components/WhyToolNest";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      <Hero />
      <Trending />
      <Categories />
      <WhyToolNest />
    </main>
  );
}