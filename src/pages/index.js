import BlogSection from "@/components/BlogSection";
import FeaturedBlogs from "@/components/FeaturedBlogs";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Pagination from "@/components/Pagination";
import Promotion from "@/components/Promotion";
import TrustBrand from "@/components/TrustedBrand";

export default function Home() {
  return (
    <div>
      <Header />
      <main className="pt-24 md:pt-28">
        <Hero />
        <section className="pt-12">
          <BlogSection  />
        </section>
        <FeaturedBlogs/>
        <Pagination/>
        <TrustBrand />
        <Promotion/>
        <Footer/>
      </main>
    </div>
  );
}
