<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { testimonials } from '../../data/testimonials'

const index = ref(0)
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const autoPlayEnabled = ref(!prefersReduced)
const interactionPaused = ref(false)
let timer = null

function show(i) {
  index.value = (i + testimonials.length) % testimonials.length
}
function next(manual) {
  show(index.value + 1)
  if (manual) restartTimer()
}
function prev(manual) {
  show(index.value - 1)
  if (manual) restartTimer()
}
function restartTimer() {
  clearInterval(timer)
  if (autoPlayEnabled.value && !interactionPaused.value) {
    timer = setInterval(() => show(index.value + 1), 5000)
  }
}
function pauseForInteraction() {
  interactionPaused.value = true
  clearInterval(timer)
}
function resumeAfterInteraction(e) {
  if (e.currentTarget.contains(e.relatedTarget)) return
  interactionPaused.value = false
  restartTimer()
}
function toggleAutoPlay() {
  autoPlayEnabled.value = !autoPlayEnabled.value
  restartTimer()
}

onMounted(restartTimer)
onUnmounted(() => clearInterval(timer))
</script>

<template>
  <div
    class="testi-widget"
    @mouseenter="pauseForInteraction"
    @mouseleave="resumeAfterInteraction"
    @focusin="pauseForInteraction"
    @focusout="resumeAfterInteraction"
  >
    <div class="testi-carousel">
      <div class="testi-slide" :key="index">
        <p class="testi-quote">{{ testimonials[index].quote }}</p>
        <div class="testi-person">
          <span class="testi-avatar" aria-hidden="true">{{ testimonials[index].initial }}</span>
          <span class="testi-who">
            <b>{{ testimonials[index].name }}</b>
            <small>{{ testimonials[index].role }}</small>
          </span>
        </div>
      </div>
    </div>
    <div class="testi-controls">
      <div class="testi-dots" role="tablist" aria-label="Testimonials">
        <button
          v-for="(t, i) in testimonials"
          :key="t.name"
          type="button"
          role="tab"
          class="testi-dot"
          :class="{ active: i === index }"
          :aria-selected="i === index"
          :aria-label="`Testimonial ${i + 1} of ${testimonials.length} from ${t.name}`"
          @click="show(i); restartTimer()"
        ></button>
      </div>
      <div class="testi-arrows">
        <button
          type="button"
          class="testi-autoplay"
          :aria-label="autoPlayEnabled ? 'Pause automatic testimonials' : 'Resume automatic testimonials'"
          @click="toggleAutoPlay"
        >
          <i :class="autoPlayEnabled ? 'fa-solid fa-pause' : 'fa-solid fa-play'" aria-hidden="true"></i>
        </button>
        <button type="button" aria-label="Previous testimonial" @click="prev(true)"><i class="fa-solid fa-chevron-left"></i></button>
        <button type="button" aria-label="Next testimonial" @click="next(true)"><i class="fa-solid fa-chevron-right"></i></button>
      </div>
    </div>
  </div>
</template>
