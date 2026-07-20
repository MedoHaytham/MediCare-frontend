import ArticleCard from "./ArticleCard";

import article1 from "../../assets/blog/article1.jpg";
import article2 from "../../assets/blog/article2.jpg";
import article3 from "../../assets/blog/article3.jpg";

const articles = [
  {
    image: article1,
    category: "Nutrition",
    date: "March 12, 2024",
    readTime: "6 min read",
    title: "The Gut-Brain Connection: How Your Diet Impacts Mood",
    description:
      "Recent clinical studies suggest that the microbiome in your gut may influence mental health more than previously thought.",
    author: "Dr. Amy Chen",
  },

  {
    image: article2,
    category: "Mental Health",
    date: "March 10, 2024",
    readTime: "4 min read",
    title: "Digital Detox: 5 Practical Steps to Reduce Screen Anxiety",
    description:
      "Simple habits that help improve focus, reduce stress, and create a healthier relationship with technology.",
    author: "Mark Smith",
  },

  {
    image: article3,
    category: "Fitness",
    date: "March 8, 2024",
    readTime: "7 min read",
    title: "HIIT for Longevity: Why High Intensity Training Works",
    description:
      "Discover how short, effective workouts can improve cardiovascular health and support long-term wellness.",
    author: "John Rivers",
  },
];

const FeaturedArticles = () => {
  return (
    <section className="py-12">
      <div className="container mx-auto px-5">

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {articles.map((article, index) => (
            <ArticleCard key={index} {...article} />
          ))}

        </div>

      </div>
    </section>
  );
};

export default FeaturedArticles;