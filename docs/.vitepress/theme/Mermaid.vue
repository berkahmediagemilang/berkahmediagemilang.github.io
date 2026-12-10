<template>
  <div v-html="svg" :class="props.class"></div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import mermaid from 'mermaid'
import { useData } from 'vitepress'

const props = defineProps({
  id: { type: String, required: true },
  graph: { type: String, required: true },
  class: { type: String, default: 'mermaid' },
})

const { isDark } = useData()
const svg = ref('')

let observer
let timer
let disposed = false

function decode(graph) {
  try {
    return decodeURIComponent(graph)
  } catch {
    return graph
  }
}

async function draw() {
  const code = decode(props.graph)
  mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'loose',
    theme: isDark.value ? 'dark' : 'default',
  })
  // A fresh render id avoids collisions when an appearance change triggers a
  // second render while the first one is still in flight.
  const renderId = `${props.id}-${Math.random().toString(36).slice(2, 10)}`
  try {
    const result = await mermaid.render(renderId, code)
    if (!disposed) svg.value = result.svg
  } catch (error) {
    if (!disposed) svg.value = `<pre class="mermaid-error">${String(error?.message || error)}</pre>`
  }
}

function schedule() {
  clearTimeout(timer)
  timer = setTimeout(draw, 0)
}

onMounted(() => {
  schedule()
  observer = new MutationObserver(schedule)
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  })
})

onUnmounted(() => {
  disposed = true
  clearTimeout(timer)
  observer?.disconnect()
})
</script>
