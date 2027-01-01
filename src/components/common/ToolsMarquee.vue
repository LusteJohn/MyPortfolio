<script setup>
import { computed } from 'vue'
import { toolGroups } from '../../data/tools'

const tracks = computed(() =>
  toolGroups.map((group) => ({
    ...group,
    items: [...group.items, ...group.items]
  }))
)
</script>

<template>
  <section class="skills-section" aria-labelledby="skills-title">
    <div class="skills-heading">
      <div>
        <span class="eyebrow">The toolkit</span>
        <h2 id="skills-title">Tools for ideas that work anywhere.</h2>
      </div>
      <p>From thoughtful interfaces to reliable offline data and deployment.</p>
    </div>
    <div class="skills-carousel" aria-label="Technology categories">
      <div v-for="track in tracks" :key="track.name" class="skills-track-row">
        <h3 class="skills-track-label">{{ track.name }}</h3>
        <div class="tool-track-mask">
          <div class="tool-track">
            <span
              v-for="(item, index) in track.items"
              :key="`${item.label}-${index}`"
              class="tool-pill"
              :aria-hidden="index >= track.items.length / 2 ? 'true' : undefined"
            >
              <i :class="item.icon" aria-hidden="true"></i>{{ item.label }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
