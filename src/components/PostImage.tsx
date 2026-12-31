import type { Post } from '@/src/lib/blog';

/** An article's image. Shows nothing, leaving the frame's own color, if it has none. */
export default function PostImage({ post, className }: { post: Post; className: string }) {
  if (!post.image) return null;
  return (
    <img
      src={post.image}
      alt={post.imageAlt}
      className={`w-full h-full object-cover ${className}`}
      referrerPolicy="no-referrer"
    />
  );
}
