import ArticleCard from "./ArticleCard";
import SmallBlogCard from "./SmallBlogCard";

const articles = [
  {
    image: "https://picsum.photos/600/400?random=1",
    category: "Nutrition",
    date: "March 12, 2024",
    readTime: "6 min read",
    title: "The Gut-Brain Connection: How Your Diet Impacts Mood",
    description:
      "Recent studies suggest your gut microbiome has a strong influence on mental health and overall well-being.",
    author: "Dr. Amy Chen",
  },
  {
    image: "https://picsum.photos/600/400?random=2",
    category: "Fitness",
    date: "March 10, 2024",
    readTime: "5 min read",
    title: "5 Daily Habits for Better Heart Health",
    description:
      "Simple lifestyle changes that can help improve cardiovascular health and reduce health risks.",
    author: "Dr. John Smith",
  },
  {
    image: "https://picsum.photos/600/400?random=3",
    category: "Mental Health",
    date: "March 8, 2024",
    readTime: "4 min read",
    title: "Managing Stress in a Busy Lifestyle",
    description:
      "Learn practical ways to reduce stress and improve emotional well-being every day.",
    author: "Sarah Wilson",
  },
];

const smallBlogs = [
  {
    image: "https://picsum.photos/300/200?random=4",
    category: "Medical News",
    title: "The Future of Personalized Medicine",
    date: "Feb 28, 2024",
    readTime: "6 min read",
  },
  {
    image: "https://picsum.photos/300/200?random=5",
    category: "Mental Health",
    title: "Sleep Hygiene: 10 Rituals for Better Sleep",
    date: "Feb 26, 2024",
    readTime: "4 min read",
  },
];

const BlogGrid = () => {
  return (
    <section>
      {/* Large Cards */}
      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
        {articles.map((article, index) => (
          <ArticleCard key={index} {...article} />
        ))}
      </div>

      {/* Small Cards */}
      <div className="grid md:grid-cols-2 gap-8 mt-10">
        {smallBlogs.map((blog, index) => (
          <SmallBlogCard key={index} {...blog} />
        ))}
      </div>
    </section>
  );
};

export default BlogGrid;