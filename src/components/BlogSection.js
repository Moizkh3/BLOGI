// components/BlogSection.js
import Blog from "./Blog";

const blogData = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1590650516494-0c8e4a4dd67e?w=1200&h=800&auto=format&fit=crop&q=60",
    title: "Color Psychology in UI: How to Choose the Right Palette",
    category: "UI/UX design",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1714974528646-ea024a3db7a7?w=1200&h=800&auto=format&fit=crop&q=60",
    title: "Designing Interactive Interfaces for Users",
    category: "UI/UX design",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1713947501966-34897f21162e?w=1200&h=800&auto=format&fit=crop&q=60",
    title: "The Psychology Behind Color Choices in Design",
    category: "UI/UX design",
  },
];

export default function BlogSection() {
  return (
    <section className="text-center pt-20 px-6 md:px-16 lg:px-24 xl:px-32">
      <h1 className="text-3xl font-semibold text-center mx-auto">Latest Blog</h1>
      <p className="text-sm text-slate-500 text-center mt-2 max-w-lg mx-auto">
        Stay ahead of the curve with fresh content on code, design, startups, and everything in between.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-8 pt-12">
        {blogData.map((blog, index) => (
          <Blog
           id={blog.id}
            key={index}
            image={blog.image}
            title={blog.title}
            category={blog.category}
          />
        ))}
      </div>
    </section>
  );
}
