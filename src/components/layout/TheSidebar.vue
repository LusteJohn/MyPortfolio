<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import profileImage from '../../assets/images/profile_pixel.webp'
import { useNavigation } from '../../composables/useNavigation'
import { useCommandPalette } from '../../composables/useCommandPalette'
import { socials } from '../../data/social'
import { modShortcut } from '../../utils/modKey'
import ResumeModal from '../common/ResumeModal.vue'
import ThemeToggle from '../common/ThemeToggle.vue'

const { currentPage, goTo } = useNavigation()
const { open: openCmdk } = useCommandPalette()
const isMobileNavOpen = ref(false)
const isMobile = ref(false)

const avatarInitials = computed(() => 'JM')

function onResize() {
  isMobile.value = window.matchMedia('(max-width: 900px)').matches
}

onMounted(() => {
  onResize()
  window.addEventListener('resize', onResize)
})
onUnmounted(() => window.removeEventListener('resize', onResize))

const navItems = [
  { page: 'home', icon: 'fa-solid fa-house', label: 'Home' },
  { page: 'work', icon: 'fa-solid fa-folder-open', label: 'Projects' },
  { page: 'contact', icon: 'fa-solid fa-envelope', label: 'Contact' }
]

function select(page) {
  goTo(page)
  isMobileNavOpen.value = false
}
</script>

<template>
  <aside class="sidebar">
    <div v-if="!isMobile" class="avatar avatar--profile">
      <img class="avatar-img" :src="profileImage" alt="John Mark Luste">
    </div>
    <div v-else class="avatar avatar-initials">{{ avatarInitials }}</div>
    <div class="name">John Mark Luste</div>
    <div class="handle">@johnmarkdev</div>
    <div class="sidebar-status"><span></span> Open to new roles</div>
    <ResumeModal show-download source="sidebar" label="Resume" />
    <div class="mobile-actions">
      <ThemeToggle />

      <button
        v-if="isMobile"
        type="button"
        class="menu-toggle cmdk-mobile-trigger"
        aria-label="Open search and actions"
        aria-haspopup="dialog"
        @click="openCmdk"
      >
        <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
      </button>

      <button class="menu-toggle" aria-label="Toggle menu" :aria-expanded="isMobileNavOpen" @click="isMobileNavOpen = !isMobileNavOpen">
        <i class="fa-solid fa-bars"></i>
      </button>
    </div>

    <div class="social-row">
      <a v-for="s in socials" :key="s.label" :href="s.href" :aria-label="s.label">
        <i :class="s.icon"></i>
      </a>
    </div>

    <nav class="side-nav" :class="{ open: isMobileNavOpen }">
      <button
        v-for="item in navItems"
        :key="item.page"
        :class="{ active: currentPage === item.page }"
        :aria-current="currentPage === item.page ? 'page' : undefined"
        @click="select(item.page)"
      >
        <i :class="item.icon"></i>
        <span>{{ item.label }}</span>
        <b aria-hidden="true">→</b>
      </button>
    </nav>

    <button type="button" class="cmdk-trigger" aria-haspopup="dialog" @click="openCmdk">
      <span><i class="fa-solid fa-magnifying-glass"></i>&nbsp; Jump to…</span>
      <kbd>{{ modShortcut() }}</kbd>
    </button>

    <div class="sidebar-foot">© 2026 John Mark Luste</div>
  </aside>
</template>
