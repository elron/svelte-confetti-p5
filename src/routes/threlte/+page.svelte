<script>
  import VanillaConfetti from "$lib/VanillaConfetti.svelte";
</script>

<div class="page">
  <VanillaConfetti 
    amount={150}
    loop={true}
    wind={5}
    power={25}
    weight={80}
    minSize={5}
    maxSize={15}
  />
</div>

<style>
  .page {
    background: #1a1a1a;
    min-height: 100vh;
    width: 100vw;
    position: relative;
    overflow: hidden;
  }
</style>