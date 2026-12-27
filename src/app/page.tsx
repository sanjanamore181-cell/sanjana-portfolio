import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="bg-background">
        <Hero />
        {/* Placeholder so the page can scroll while we build the other sections */}
        <div className="mx-auto max-w-6xl px-6 py-32">
          <p className="text-muted">
            Next sections will be built here: About, Skills, Projects,
            Experience, Achievements, Contact.
          </p>
        </div>
      </main>
    </>
  );
}
