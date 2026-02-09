// pages/blog/[id].js
import { useRouter } from "next/router";

const blogDetails = [
  {
    id: 1,
    title: "Color Psychology in UI: How to Choose the Right Palette",
    category: "UI/UX design",
    image: "https://images.unsplash.com/photo-1590650516494-0c8e4a4dd67e?w=1200&h=800&auto=format&fit=crop&q=60",
    content: "Detailed content for blog 1 goes here...",
  },
  {
    id: 2,
    title: "Designing Interactive Interfaces for Users",
    category: "UI/UX design",
    image: "https://images.unsplash.com/photo-1714974528646-ea024a3db7a7?w=1200&h=800&auto=format&fit=crop&q=60",
    content: "Detailed content for blog 2 goes here...",
  },
  {
    id: 3,
    title: "The Psychology Behind Color Choices in Design",
    category: "UI/UX design",
    image: "https://images.unsplash.com/photo-1713947501966-34897f21162e?w=1200&h=800&auto=format&fit=crop&q=60",
    content: "Detailed content for blog 3 goes here...",
  },
];

export default function BlogDetails() {
  const router = useRouter();
  const { id } = router.query;

  const blog = blogDetails.find((b) => b.id === Number(id));

  if (!blog) return <p className="p-4">Blog not found</p>;

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <img
        src={blog.image}
        alt={blog.title}
        className="rounded-lg w-full max-h-80 object-cover"
      />
      <h1 className="text-2xl font-bold mt-4">{blog.title}</h1>
      <p className="text-sm text-indigo-600 mt-1">{blog.category}</p>
      <p className="mt-4 text-gray-700">{blog.content}</p>
    </div>
  );
}
