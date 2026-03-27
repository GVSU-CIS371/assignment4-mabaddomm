<template>
  <div class="syrup"></div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useBeverageStore } from "../stores/beverageStore";
const beverageStore = useBeverageStore();
const newColor = computed(() => beverageStore.currentSyrup.color)
</script>

<style lang="scss" scoped>
@mixin syrup-layer($color) {
  background: repeating-linear-gradient(
    45deg,
    white,
    white 10px,
    $color 10px,
    $color 20px
  );
}
.syrup {
  transform: translateY(400%);
  @include syrup-layer(v-bind(newColor));
  position: relative;
  width: 100%;
  height: 20%;
  animation: pour-tea 2s 1s forwards;
  z-index: 2;
  /*background: repeating-linear-gradient(
    45deg,
    var(--texture-color),
    var(--texture-color) 10px,
    rgba(225, 207, 149, 1) 10px,
    rgba(225, 207, 149, 1) 20px
  );*/
}
</style>
