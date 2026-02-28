import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main className="bg-black text-white overflow-x-hidden">
      <Hero />
      <div className="h-[200vh] bg-black"></div>
    </main>
  );
}