import { mono } from '@/commonComponents/fonts';
import BlogCard from './BlogCard';
import Pagination from './Pagination';

export default function BlogGrid({ posts }) {
  return (
    <section className="px-6 pb-16 sm:px-10">
      {posts.length === 0 ? (
        <p className={`${mono.className} text-sm text-[#502300]/80`}>No articles match your search.</p>
      ) : (
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <BlogCard key={i} post={post} />
          ))}
        </div>
      )}

      <Pagination />
    </section>
  );
}