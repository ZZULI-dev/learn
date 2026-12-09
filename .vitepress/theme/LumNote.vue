<script setup lang="ts">
import { withBase } from 'vitepress'

withDefaults(defineProps<{ title?: string }>(), { title: 'Lum 的小提示' })
</script>

<template>
  <aside class="lum-note">
    <img :src="withBase('/lum/lum-avatar-small.png')" alt="Lum" width="72" height="72">
    <div class="lum-note__content">
      <strong>{{ title }}</strong>
      <div class="lum-note__body"><slot /></div>
    </div>
  </aside>
</template>
