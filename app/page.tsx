import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import StatsBar from "@/components/stats-bar";
import HowItWorks from "@/components/how-it-works";
import Categories from "@/components/categories";
import WhyOpenWork from "@/components/why-openwork";
import Testimonials from "@/components/testimonials";
import FeaturedFreelancers from "@/components/featured-freelancers";
import CtaSection from "@/components/cta-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <StatsBar />
      <HowItWorks />
      <Categories />
      <WhyOpenWork />
      <Testimonials />
      <FeaturedFreelancers />
      <CtaSection />
      <Footer />
    </main>
  );
}
