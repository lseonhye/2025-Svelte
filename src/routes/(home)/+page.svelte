
<!-- 논리부분 -->
<script lang="ts">
    import StatCard from "@/lib/components/ui/StatCard.svelte";
    import { theme, toggleTheme } from "@/lib/stores/thems";
    
    import { error } from "@sveltejs/kit";

  let count = $state(0);

  let firstName : string = $state("Seonhye");
  let lastName : string = $state("Lee");

  let fullName : string = $derived(`(${firstName} ${lastName})`);

  let activeUser = $state(120);
  let totalUsers = $state(220);

  type Activity = {
    id : number;
    user: string;
    action: string;

  };

  let activities: Array<Activity> = $state([
    {
      id: 1,
      user: "seonhye lee",
      action: "Updated Profile."
    },
    {
      id: 2,
      user: "seonhye lee1", 
      action: "create new document."
    },
  ]);

  const activityPromise = new Promise<string>((resolve) => {
  setTimeout(()=> resolve("Completed load logs."), 2000);
});

  function add() {
    return count++;
  }

  function increaseVisitors() {
    return totalUsers++;
    
  }

</script>

<h1 class="text-2xl font-black">
  {count}

</h1>

<button onclick={add}>
click: {count}"

</button>

<h1 class="text-8xl text-pink-200">
  {fullName}
</h1>

<h1 class="text-8xl text-pink-150">
  환영합니다.
</h1>

<!-- 이름 -->
<div class="mt-8 p-6 bg-white rounded-lg shadow-md dark:bg-gray-800">
  <h3 class="font-bold text-lg mb-4">
    사용자 프로필(Rune Test)
  </h3>

  <div >
    <label for="firstName" class="pr-2">
      First Name :
    </label>

    <input id="firstName"
    bind:value={firstName}
    class="=border rounded px-2 py-1 dark:bg=gray-700"
    />
  </div>

    <div >
    <label for="lastName" class="pr-2">
      First Name :
    </label>

    <input id="lastName"
    bind:value={lastName}
    class="=border rounded px-2 py-1 dark:bg=gray-700"
    />
  </div>

  <p class="mt-4">
    Full Name: <span class="font-bold text-pink-500">
      {fullName}
    </span>
  </p>
  
</div>

<div class="text-sm text-center">
  <p>
    이곳에서는 차트나 다른 정보들을 관리할 수 있습니다.
    </p> 
</div>

  <div class="mt-6 p-6 bg-white rounded-lg shadow-md dark:bg-gray-800">
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 my-8">
      <StatCard title="총 방문자" value={totalUsers} icon="😀" />
      <StatCard title="활성 사용자" value={activeUser} icon="🤒" />
      <StatCard title="방문자 추가 버튼" value={activeUser} icon="➕" />


    <div class="text-center mt-4">
                <button onclick={increaseVisitors} class="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
      방문자 추가 </button>

  </div>
    </div>
  </div>
        

<!-- 활동로그 -->
 <!-- <div class="mt-8 p-6 bg-white rounded-lg shadow-md dark:bg-gray-800">
  <h3 class="font-bold text-lg mb-4">
    최근 활동
  </h3>

  {#await activityPromise}
<p class="text-gray-500">
  불러오는 중
</p>
{:then message}
<p class="text-green-50 mb-4">
  {message}
</p>
<ul>
  {#each activities} as activity (activity.id)}
  <li class="mb-2">
<span class="font-semibold">
  {activity.user}
</span>
님이 {activity.action}.
</li>
{:else}
<p> 표시할 활동이 없음</p>

    
  {/each}
</ul>
{:catch error}
<p class="text-2xl"
오류가 발생했습니디ㅏ: {error.message}
</p>
{/await}
</div> -->
<button onclick={toggleTheme}
class="flex items-center gap-2
w-full text-left px-4 py-2 rounded-lg
hover:bg-amber-50 dark:hover:bg-amber-50"
>
{#if $theme === "light"}
<span>🌙</span><span>DarkMode</span>
{:else}
<span>☀️</span><span>LightMode</span>
{/if}
</button>

<!-- 활동 로그 -->
<div class="mt-8 bg-white rounded-lg shadow-md dark:bg-gray-800 p-6">
  <h3 class="font-bold text-lg mb-4">
    최근 활동
  </h3>

  {#await activityPromise}
    <p class="text-gray-500">
      불러오는 중...
    </p>
  {:then message}
    <p class="text-green-500 mb-4 font-semibold">
      {message}
    </p>
    <ul>
      {#each activities as activity (activity.id)}
        <li class="py-2 border-b dark:border-gray-700 last:border-b-0">
          <span class="font-semibold">
            {activity.user}
          </span>
          님이 {activity.action}.
        </li>
      {:else}
        <p>표시할 활동이 없습니다.</p>
      {/each}
    </ul>
  {:catch error}
    <p class="text-red-500">
      오류가 발생했습니다: {error.message}
    </p>
  {/await}
</div>  