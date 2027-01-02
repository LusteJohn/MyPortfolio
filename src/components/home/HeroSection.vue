<script setup>
import StatusBadge from '../common/StatusBadge.vue'
import StatRow from './StatRow.vue'
import ResumeModal from '../common/ResumeModal.vue'
import { useNavigation } from '../../composables/useNavigation'
import profileImage from '../../assets/images/profile.webp'
import { socials } from '../../data/social'

const { goTo } = useNavigation()
</script>

<template>
  <div class="topbar">
    <div class="home-hero-portrait">
      <img :src="profileImage" alt="Portrait of John Mark Luste">
    </div>

    <div class="home-hero-copy">
      <StatusBadge />
      <div class="eyebrow">Web &amp; System Developer</div>
      <h1>John Mark Luste</h1>
      <p class="sub">Building useful web and system applications.</p>
      <p class="sub-support">I design and build practical offline-first apps, thoughtful systems, and custom tools for real-world needs.</p>
      <div class="cta-row">
        <button type="button" class="cta-pill" @click="goTo('work')">
          View projects <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </button>
        <button type="button" class="cta-pill cta-pill--ghost" @click="goTo('contact')">
          <i class="fa-regular fa-envelope" aria-hidden="true"></i> Email
        </button>
        <ResumeModal show-download source="hero" label="Résumé" />
      </div>
      <div class="hero-socials" aria-label="Social profiles">
        <a v-for="social in socials.slice(0, 3)" :key="social.label" :href="social.href" target="_blank" rel="noopener noreferrer">
          {{ social.label }} <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
        </a>
      </div>
      <StatRow />
    </div>
  </div>
</template>
