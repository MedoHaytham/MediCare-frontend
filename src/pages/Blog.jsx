import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import BlogHero from "../components/BlogHero";
import ArticleCard from "../components/ArticleCard";
import BlogSearch from "../components/BlogSearch";
import BlogCategories from "../components/BlogCategories";
import SmallBlogCard from "../components/SmallBlogCard";
import BlogGrid from "../components/BlogGrid";
import Newsletter from "../components/Newsletter";

const Blog = () => {
  return (
    <>

      <main className="bg-slate-50 min-h-screen">

        <BlogHero />

        <div className="max-w-7xl mx-auto px-6 py-12">

          <div className="flex flex-col lg:flex-row justify-between gap-6 mb-10">

            <BlogCategories />

            <BlogSearch />

          </div>

          <BlogGrid />

        </div>

        <Newsletter />

      </main>


    </>
  );
};

export default Blog;