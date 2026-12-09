<script setup lang="ts">
import { computed } from 'vue'
import RoadmapTree from './RoadmapTree.vue'
import { roadmapsById } from './roadmaps/registry'

const props = defineProps<{ id: string }>()

const graph = computed(() => roadmapsById.get(props.id))
</script>

<template>
  <RoadmapTree v-if="graph" :graph="graph" />
</template>
