import { dev } from "$app/environment";
import type { Post } from "$lib/types/post";



type PostDatabase = {
    posts: Post[];
};

declare global {
    var __post_db: PostDatabase | undefined;
}

export const db: PostDatabase = globalThis.__post_db ?? {
    posts: Array.from({ length: 50 }).map((_, i) => {
        const views = Math.floor(Math.random() * 100);
        const id = i + 1;

        return {
            id,
            title: `${id}번째 게시글 제목 `,
            content: `${id}번째 게시글 제목 `,
            author: `${(id % 5) + 1}번째 작성자`,
            createdAt: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24 * 30)
                .toISOString()
                .split("T")[0],
            views,
        };
    }),
};

if (dev) globalThis.__post_db = db;

export const postDb = db;