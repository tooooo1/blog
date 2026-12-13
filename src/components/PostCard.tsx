import { Post } from "@/types/blog";
import { formatDotDate } from "@/utils/getPosts";
import { EntryCard } from "./EntryCard";

interface PostCardProps {
  post: Post;
  showDescription?: boolean;
}

export function PostCard({ post, showDescription = false }: PostCardProps) {
  return (
    <EntryCard
      href={`/blog/${post.slug}`}
      title={post.title}
      date={post.publishedAt}
      dateLabel={post.publishedAt ? formatDotDate(post.publishedAt) : undefined}
      description={showDescription ? post.description : undefined}
    />
  );
}
