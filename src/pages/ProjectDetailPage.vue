<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import ProjectIllustration from '../components/work/ProjectIllustration.vue'
import { projects } from '../data/projects'
import { statusMeta } from '../data/projectStatus'
import { getProjectImages } from '../utils/projectImages'
import { getToolIcon } from '../data/toolIcons'

const route = useRoute()
const activeImage = ref(0)

const project = computed(() => projects.find((item) => item.id === route.params.id))
const images = computed(() => getProjectImages(project.value?.images))
const caseStudySections = computed(() => {
  const item = project.value
  if (!item) return []
  return [
    { label: 'The problem', value: item.problem },
    { label: 'The approach', value: item.solution },
    { label: 'Architecture', value: item.architecture },
    { label: 'Offline behavior', value: item.offlineBehavior },
    { label: 'Outcome', value: item.results || item.outcome },
    { label: 'Challenges', value: item.challenge }
  ].filter((section) => section.value)
})

watch(
  project,
  (item) => {
    activeImage.value = 0
    document.title = item
      ? `${item.title} — Project case study | John Mark Luste`
      : 'Project not found — John Mark Luste'
    const description = document.querySelector('meta[name="description"]')
    if (description) description.content = item?.summary || 'The requested project could not be found.'
  },
  { immediate: true }
)
</script>

<template>
  <section id="project-detail">
    <template v-if="project">
      <div class="project-detail-back">
        <router-link :to="{ name: 'work' }" class="cta-pill cta-pill--ghost">
          <i class="fa-solid fa-arrow-left" aria-hidden="true"></i> All projects
        </router-link>
      </div>

      <header class="project-detail-header">
        <div>
          <div class="eyebrow">Project case study</div>
          <span class="project-detail-status" :class="statusMeta[project.status]?.class">
            {{ statusMeta[project.status]?.label || project.status }}
          </span>
          <h1>{{ project.title }}</h1>
          <p class="sub">{{ project.summary }}</p>
          <p class="project-detail-meta">
            {{ project.role || 'Solo' }}            <template v-if="project.timeline"> · {{ project.timeline }}</template>
            <template v-else-if="project.year"> · {{ project.year }}</template>
          </p>
        </div>
        <div class="project-detail-visual">
          <img
            v-if="images.length"
            :src="images[activeImage]"
            :alt="`${project.title} screenshot ${activeImage + 1} of ${images.length}`"
          >
          <ProjectIllustration v-else :id="project.id" />
          <div v-if="images.length > 1" class="project-detail-thumbs" aria-label="Project screenshots">
            <button
              v-for="(image, index) in images"
              :key="image"
              type="button"
              :aria-label="`Show screenshot ${index + 1}`"
              :aria-pressed="activeImage === index"
              :class="{ active: activeImage === index }"
              @click="activeImage = index"
            >
              <img :src="image" alt="">
            </button>
          </div>
        </div>
      </header>

      <div class="project-detail-content">
        <article class="project-detail-story">
          <section v-for="section in caseStudySections" :key="section.label" class="project-detail-section">
            <h2>{{ section.label }}</h2>
            <p>{{ section.value }}</p>
          </section>
          <section v-if="project.tools?.length" class="project-detail-section">
            <h2>Built with</h2>
            <ul class="project-detail-stack">
              <li v-for="tool in project.tools" :key="tool">
                <i :class="getToolIcon(tool)" aria-hidden="true"></i> {{ tool }}
              </li>
            </ul>
          </section>
        </article>

        <aside class="project-detail-aside" aria-label="Project links and details">
          <h2>Project details</h2>
          <p v-if="project.context?.length">{{ project.context.join(' · ') }}</p>
          <div class="project-detail-links">
            <a v-if="project.live" :href="project.live" target="_blank" rel="noopener noreferrer" class="cta-pill">
              Open live project <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
            </a>
            <a v-if="project.code" :href="project.code" target="_blank" rel="noopener noreferrer" class="cta-pill cta-pill--ghost">
              View source code <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
            </a>
            <router-link v-if="!project.live && !project.code" :to="{ name: 'contact' }" class="cta-pill">
              Ask about this project <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </router-link>
          </div>
        </aside>
      </div>

      <div class="project-detail-footer">
        <router-link :to="{ name: 'work' }" class="cta-pill cta-pill--ghost">
          <i class="fa-solid fa-arrow-left" aria-hidden="true"></i> Back to all projects
        </router-link>
        <router-link :to="{ name: 'contact' }" class="cta-pill">
          Discuss a similar project <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </router-link>
      </div>
    </template>

    <div v-else class="project-detail-missing">
      <div class="eyebrow">Project not found</div>
      <h1>That case study isn’t available.</h1>
      <p class="sub">The project may have moved or the link may be incorrect.</p>
      <router-link :to="{ name: 'work' }" class="cta-pill">Browse all projects</router-link>
    </div>
  </section>
</template>
