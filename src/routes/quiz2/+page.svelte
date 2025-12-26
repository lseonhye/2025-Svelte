<script lang="ts">
import { posts } from "$lib/data/posts";

  let currentPage = $state(1);
  const pageSize = 10;
  const totalPages = Math.ceil(posts.length / pageSize);

  const pagedPosts = $derived((): Posts[] =>
    posts.slice((currentPage - 1) * pageSize, currentPage * pageSize)
  );

  function goToPage(page: number) {
    if (page >= 1 && page <= totalPages) {
      currentPage = page;
    }
  }
</script>
<h1 class="text-3xl font-bold mb-6">게시판</h1>

<div class="overflow-x-auto bg-white shadow rounded-lg">
  <table class="min-w-full divide-y divide-gray-200">
    <thead class="bg-gray-50 text-gray-600 text-left text-sm font-semibold">
      <tr>
        <th class="px-6 py-3">ID</th>
        <th class="px-6 py-3">제목</th>
        <th class="px-6 py-3">작성자</th>
        <th class="px-6 py-3">작성일</th>
        <th class="px-6 py-3">조회수</th>
      </tr>
    </thead>
<tbody class="divide-y divide-gray-100 text-sm text-gray-800">
  {#each pagedPosts() as post}
    <tr class="hover:bg-gray-50">
      <td class="px-6 py-3">{post.id}</td>
<td class="px-6 py-3">
  <a href={`/quiz2/${post.id}`} class="text-blue-600 underline hover:font-semibold">
    {post.title}
  </a>
</td>      <td class="px-6 py-3">{post.author}</td>
      <td class="px-6 py-3">{post.date}</td>
      <td class="px-6 py-3">{post.views}</td>
    </tr>
  {/each}
</tbody>
  </table>
</div>

<!-- 페이지네이션 -->
<div class="flex justify-center items-center gap-2 mt-6">
  <button
    on:click={() => goToPage(currentPage - 1)}
    class="px-3 py-1 rounded border text-sm disabled:opacity-50"
    disabled={currentPage === 1}
  >
    이전
  </button>

  {#each Array(totalPages) as _, i}
    <button
      on:click={() => goToPage(i + 1)}
      class={`px-3 py-1 rounded border text-sm ${
        currentPage === i + 1 ? 'bg-blue-600 text-white font-semibold' : ''
      }`}
    >
      {i + 1}
    </button>
  {/each}

  <button
    on:click={() => goToPage(currentPage + 1)}
    class="px-3 py-1 rounded border text-sm disabled:opacity-50"
    disabled={currentPage === totalPages}
  >
    다음
  </button>
</div>