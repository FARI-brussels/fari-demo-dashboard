<template>
  <DemoView :initial-demo="initialDemo" :fullscreen="true" :demos="demos" />
</template>

<script setup lang="ts">
import DemoView from './components/DemoView.vue'
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { fetchDemos } from '../backend/server.ts'
import type { Demo } from '@/types'
const route = useRoute()

const initialDemo = computed(() => route.path.split('/').pop() || undefined)
const fullscreen = computed(() => route.query.fullscreen === 'true')

const demos = ref<Demo[]>([])

onMounted(async () => {
  const res = await fetchDemos()
  if (Array.isArray(res)) {
    console.log({ res })

    demos.value = [
      ...(res as Demo[]),
      {
        image: '/thumbnails/traffic-twin.png',
        title: {
          en: 'Traffic Twin',
        },
        description: {
          en: 'traffic simulation',
        },
        slug: 'traffic-twin',
        url: 'http://localhost:5173',
      },
    ]
  } else {
    console.error('Unexpected response format:', res)
    demos.value = []
  }
})
</script>
