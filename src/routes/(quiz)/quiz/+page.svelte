<!-- 논리부분 -->
<script lang="ts">
  import QuizStatCard from "@/lib/components/ui/QuizStatCard.svelte";
  import StatCard from "@/lib/components/ui/StatCard.svelte";

  let count = $state(0);

  let name: string = $state("");
  let currentTime: string = $state(new Date().toLocaleTimeString());
  let isLoading: boolean = false;
  const minLength = 3;

  function loadTime() {
    isLoading = true;
    currentTime = "로딩 중...";

    setTimeout(() => {
      currentTime = new Date().toLocaleTimeString();
      isLoading = false;
    }, 2000);
  }

  let firstName: string = $state("Seonhye");
  let lastName: string = $state("Lee");
  let fullName: string = $derived(`(${firstName} ${lastName})`);

  let activeUser = $state(120);
  let totalUsers = $state(220);

  // let title = $state("제목");
  // let tminLength = $state("최소 글자 수");

  type Activity = {
    id: number;
    user: string;
    action: string;
  };

  let activities: Array<Activity> = $state([
    {
      id: 1,
      user: "선혜 이",
      action: "Updated Profile.",
    },
    {
      id: 2,
      user: "보검 박",
      action: "create new document.",
    },
  ]);

  const activityPromise = new Promise<string>((resolve) => {
    setTimeout(() => resolve("Completed load logs."), 2000);
  });

  function add() {
    return count++;
  }

  function increaseVisitors() {
    return totalUsers++;
  }
</script>

<!-- 대시보드 전체 -->
<div class="p-6 space-y-12">
  <!-- 상단 영역 -->
  <section class="space-y-4">
    <h1 class="text-2xl font-black">{count}</h1>
    <button
      on:click={add}
      class="px-4 py-2 bg-gray-600 text-white rounded hover:bg-blue-700"
    >
      Click: {count}
    </button>
    <h1 class="text-4xl font-bold text-pink-300">{fullName}</h1>
    <h2 class="text-xl font-semibold text-gray-600 dark:text-gray-300">
      환영합니다.
    </h2>
  </section>

  <!-- 사용자 프로필 -->
  <section class="bg-white dark:bg-gray-800 p-6 rounded shadow space-y-4">
    <h3 class="text-lg font-bold">사용자 프로필 (Rune Test)</h3>
    <div class="space-y-2">
      <label>First Name:</label>
      <input
        bind:value={firstName}
        class="border rounded px-2 py-1 dark:bg-gray-700"
      />
      <label>Last Name:</label>
      <input
        bind:value={lastName}
        class="border rounded px-2 py-1 dark:bg-gray-700"
      />
    </div>
    <p class="mt-4">
      Full Name:
      <span class="font-bold text-pink-500">{fullName}</span>
    </p>
  </section>

  <!-- 퀴즈 StatCard 포함 -->
  <section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    <QuizStatCard title="이름 카드" {minLength} icon="🌷" />
    <QuizStatCard title="시간 카드" {minLength} icon="💕" />
    <StatCard title="총 방문자" value={totalUsers} icon="💖" />
    <StatCard title="활성 사용자" value={activeUser} icon="🌸" />
  </section>

  <!-- 이름 입력 표시 -->
  <section class="bg-white dark:bg-gray-800 p-6 rounded shadow space-y-4">
    <h3 class="text-lg font-bold">이름 입력</h3>
    <h4 class="text-sm text-gray-600 dark:text-gray-400"> ex. 이선혜</h4>

    <input
      bind:value={name}
      placeholder="이름을 한글로 세 자리 이내로 입력하세요"
      class="w-full border px-3 py-2 rounded dark:bg-gray-700 dark:text-white"
    />

    <p class="text-sm text-gray-600 dark:text-gray-400">
      현재 이름 길이: {name.length} 자
    </p>

    {#if name.length >= minLength}
      <p class="text-blue-500 dark:text-blue-600">안녕하세요, {[name]}님!</p>
    {/if}
  </section>

  <!-- 시간 로딩 및 표시 -->
  <section class="bg-white dark:bg-gray-800 p-6 rounded shadow space-y-4">
    <h3 class="text-lg font-bold">현재 시간 표시</h3>

    <button
      on:click={loadTime}
      class="px-4 py-2 bg-pink-400 text-white rounded hover:bg-pink-600"
    >
      데이터 로딩
    </button>

    {#if isLoading}
      <p class="text-blue-500">로딩 중...</p>
    {:else if currentTime}
      <p class="text-pink-300">현재 시간: {currentTime}</p>
    {/if}
  </section>

  <!-- 방문자 수 증가 -->
  <section class="text-center">
    <button
      on:click={increaseVisitors}
      class="px-4 py-2 bg-gray-600 text-white rounded"
    >
      방문자 수 증가
    </button>
  </section>

  <!-- 활동 로그 -->
  <section class="bg-white dark:bg-gray-800 p-6 rounded shadow">
    <h3 class="text-lg font-bold mb-4">최근 활동</h3>

    {#await activityPromise}
      <p class="text-gray-500">로딩 중...</p>
    {:then message}
      <p class="text-gray-500 mb-4 font-semibold">{message}</p>
      <ul>
        {#each activities as activity (activity.id)}
          <li class="py-2 border-b dark:border-gray-700 last:border-b-0">
            <span class="font-semibold">{activity.user}</span> 님이 {activity.action}
          </li>
        {/each}
      </ul>
    {:catch error}
      <p class="text-red-500">오류 발생: {error.message}</p>
    {/await}
  </section>
</div>
