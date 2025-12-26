<script lang="ts">
    type Props = {
        title: string;
        minLength: number;
        // ? = 있어도 되고 없어도 되고
        icon?: string;
    };

    let { title, minLength, icon = "👿"}: Props = $props();

    // // 상태 변수
    // let name: string = $state("Seonhye");
    // let currentTime: string = $state(new Date().toLocaleTimeString());
    // let isLoading: boolean = false;

    $effect(() => {
        console.info(`[Effect] StatCard '${title}'님의 이름 길이는 '${minLength}'입니다.`);
    });
</script>

<div class="bg-white dark:bg-amber-50 rounded-lg shadow p-5 flex items-center gap-4">
    <div class="text-3xl bg-slate-100 dark:bg-amber-50 p-3 rounded-full">
        {icon}
    </div>
    <div>
        <h4 class="text-sm text-gray-500 dark:text-gray-400 font-bold ">
                {title}
            
        </h4>
        <p class="text-3xl font-bold">
                {minLength}
        </p>
    </div>
</div>