import { postDb} from "./database";
import type {PageServerLoad} from "../../../.svelte-kit/types/src/routes/board/$types";
import {loadEnv} from "vite";

export const load: PageServerLoad = async ({url}) => {
    const page = Number(url.searchParams.get("page")) || 1;

    const pageSize = 10;

    const response = await fetch(`http://jsonplaceholder.typicode.com/posts`);
    const allPost = await response.json();

    //페이징
    const totalPages = Math.ceil(allPost.length / pageSize);
    const startIndex = (page -1) * pageSize;
    const endIndex = startIndex + pageSize;
    const post = allPost.slice(startIndex, endIndex);

    return {
        posts: postDb.posts,
        currentPage: page,


    };
};