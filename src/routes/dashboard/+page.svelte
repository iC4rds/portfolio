<script>
  import Dashboard from '$lib/components/dashboard.svelte';
  let { data } = $props();
</script>

<div class="min-h-screen bg-catbase">
  <main>
    <Dashboard authenticated={data.authenticated} />
  </main>
</div>