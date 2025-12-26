// src/routes/bbs/[id]/+page.ts
import { posts } from "$lib/data/posts";
import type { PageLoad } from "./$types";

export const load: PageLoad = ({ params }) => {
  const id = Number(params.id);
  const post = posts.find((p) => p.id === id);

  if (!post) {
    throw new Error("Post not found");
  }

  return {
    post
  };
};