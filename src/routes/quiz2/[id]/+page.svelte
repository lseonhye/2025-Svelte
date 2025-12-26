bu<script lang="ts">
  const { data } = $props();

  const post = data.post;
</script>

<h1 class="text-3xl font-bold mb-4">{post.title}</h1>
<div class="text-sm text-gray-600 mb-4">
  작성자: {post.author} | 작성일: {post.date} | 조회수: {post.views}
</div>

<div class="bg-white p-6 rounded-lg shadow mb-6">
  {post.content}
</div>

<a href="/quiz2" class="text-blue-600 underline text-sm">← 목록으로 돌아가기</a>