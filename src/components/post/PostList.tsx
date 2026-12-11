import React from 'react';

import { PostCard, type Post } from './PostCard';

export interface PostListProps {
  posts: Array<Post>;
  /** Texto exibido quando não há posts. */
  emptyText?: string;
}

/**
 * Lista vertical de `PostCard`.
 */
export const PostList = ({ posts, emptyText = 'Nenhum post ainda.' }: PostListProps) => {
  if (posts.length === 0) return <p className="opacity-60">{emptyText}</p>;

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <PostCard key={post.href + post.title} {...post} />
      ))}
    </div>
  );
};
