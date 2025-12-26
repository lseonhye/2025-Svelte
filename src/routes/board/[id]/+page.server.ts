import { error } from '@sveltejs/kit';
import {postDb} from "@/routes/board/database";
import type {PageServerLoad} from "./$types";
import {resolve} from "$app/paths";

export const load: PageServerLoad = async ({ params, url, fetch }) => {
    const reponse = await fetch(
        `http://jsonplaceholder.typicode.com/posts/${params.id}`,
    );

    if (!reponse.ok) {
        throw error(reponse.status, "Failed to fetch post");
    }

    const post = await reponse.json();
    const fromPage = url.searchParams.get("from") ?? "1";

    return {
        post,
        fromPage
    };
};