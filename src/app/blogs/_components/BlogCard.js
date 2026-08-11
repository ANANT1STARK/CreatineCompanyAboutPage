import Image from 'next/image';
import { anton, mono } from '@/commonComponents/fonts';

export default function BlogCard({ post }) {
  return (
    <article>
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl">
        <Image src={post.image} alt={post.title} fill className="object-cover" />
      </div>
      <span
        className={`${anton.className} mt-4 inline-flex items-center gap-2 rounded-full bg-[#82572B] px-3 py-1.5 text-[11px] tracking-wide text-white`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-white" />
        {post.category}
      </span>
      <h3 className={`${anton.className} mt-3 text-xl leading-tight text-[#502300]`}>{post.title}</h3>
      <p className={`${mono.className} mt-2 text-xs leading-relaxed text-[#502300]/80`}>
        {post.description}
      </p>
    </article>
  );
}