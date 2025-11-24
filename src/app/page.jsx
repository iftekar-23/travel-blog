import Hero from "./components/Hero";
import Destinations from "./components/Destinations";
import Categories from "./components/Categories";
import FeaturedBlogs from "./components/FeaturedBlogs";
import CTA from "./components/CTA";

export default function HomePage() {
  return (
    <>
      <div className="w-7xl mx-auto">
        <Hero />
        <Destinations />
        <Categories />
        <FeaturedBlogs />
        <CTA />
      </div>
    </>
  );
}
