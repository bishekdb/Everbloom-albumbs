import { Hero } from "@/components/hero";
import { Features } from "@/components/features";
import { Templates } from "@/components/templates";
import { Testimonials } from "@/components/testimonials";
import { Pricing } from "@/components/pricing";
import { Footer } from "@/components/footer";
import { ScrollProgress } from "@/components/scroll-progress";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <main className="min-h-screen">
        <section id="home">
          <Hero />
        </section>
        <section id="templates">
          <Templates />
        </section>
        <section id="features">
          <Features />
        </section>
        <Testimonials />
        <section id="pricing">
          <Pricing />
        </section>
        <Footer />
      </main>
    </>
  );
}
