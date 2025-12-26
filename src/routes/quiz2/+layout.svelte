<script lang="ts">
import "@/app.css";

const { data, children } = $props();
</script>

<main class="min-h-screen bg-gray-100 text-gray-900 p-6">
  {@render children()}
</main>
<!-- src/routes/quiz2/+layout.svelte -->
<!-- <script lang="ts">
  import "@/app.css"; // 또는 "../../app.css" – 경로 alias 확인
  const { children } = $props();
  
</script>

{@render children()} -->