import Hero from "./components/Hero";
import Destinations from "./components/Destinations";
import Categories from "./components/Categories";
import FeaturedBlogs from "./components/FeaturedBlogs";
import CTA from "./components/CTA";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <div className="">
        <Hero />
        <Destinations />
        <Categories />
       <Link href='/destinations'><FeaturedBlogs /></Link> 
        <CTA />
      </div>
    </>
  );
}
