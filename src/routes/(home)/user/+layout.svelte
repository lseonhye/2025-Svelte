<script lang="ts">
import "@/app.css";

const { children } = $props();
</script>

<div class="min-h-screen bg-slate-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
  <div class="flex flex-col min-h-screen">
    <header class="bg-white dark:bg-gray-800 shadow-md p-4">
      <h1 class="text-xl font-bold text-center">🎀 Quiz Page 🎀</h1>
    </header>
    <main class="flex-1 p-6">
      {@render children()}
    </main>
    <footer class="bg-gray-200 dark:bg-gray-700 text-center py-4 text-sm">
      &copy; 2025 Quiz Study System
    </footer>
  </div>
</div>