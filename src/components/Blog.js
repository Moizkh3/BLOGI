// components/Blog.jsx
import Image from "next/image";
import Link from "next/link";

export default function Blog({ id, image, title, category }) {
  return (
    <Link href={`/blog/${id}`} passHref>
      <div className="cursor-pointer max-w-72 w-full hover:-translate-y-0.5 transition duration-300">
        <Image
          src={image}
          width={480}
          height={320}
          className="rounded-xl"
          alt={title}
        />
        <h3 className="text-base text-slate-900 font-medium mt-3">{title}</h3>
        <p className="text-xs text-indigo-600 font-medium mt-1">{category}</p>
      </div>
    </Link>
  );
}
