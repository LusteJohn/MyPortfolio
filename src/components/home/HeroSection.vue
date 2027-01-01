<script setup>
import StatusBadge from '../common/StatusBadge.vue'
import StatRow from './StatRow.vue'
import ResumeModal from '../common/ResumeModal.vue'
import { useTypewriter } from '../../composables/useTypewriter'
import { useNavigation } from '../../composables/useNavigation'
import { CONTACT_AVAILABILITY } from '../../data/contact'

const { goTo } = useNavigation()
const roles = ['Web Developer', 'Design Systems Lead', 'Offline App Developer', 'Simplicity Advocate']
const { text: typedRole } = useTypewriter(roles)
</script>

<template>
  <div class="topbar">
    <div>
      <StatusBadge />
      <div class="eyebrow" aria-label="Roles: Web Developer, Design Systems Lead, Offline App Developer, Simplicity Advocate">
        <span class="typed-role" aria-hidden="true">{{ typedRole }}</span>
      </div>
      <h1>Build it once.<br>Make it work anywhere.</h1>
      <p class="sub">Offline-first — works even when the connection doesn't.</p>
      <p class="sub-support">Real databases, service workers, and local storage keep the app running on a dead connection. {{ CONTACT_AVAILABILITY }}</p>
      <div class="proof-row">
        <span class="proof-chip"><span class="proof-dot" aria-hidden="true"></span> Works offline</span>
        <span class="proof-chip">Project case studies</span>
      </div>
      <div class="cta-row">
        <button type="button" class="cta-pill" @click="goTo('work')">
          View projects <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </button>
        <button type="button" class="cta-pill cta-pill--ghost" @click="goTo('contact')">
          Get in touch
        </button>
      </div>
      <div class="hero-resume-actions">
        <ResumeModal show-download source="hero" label="View résumé" />
      </div>
      <StatRow />
    </div>

    <div class="hero-side">
      <div class="hero-visual" role="img" aria-label="Illustration of connected devices, a cloud, and code showing an offline-ready application">
        <span class="hero-float hero-float--code" aria-hidden="true"><i class="fa-solid fa-code"></i></span>
        <span class="hero-float hero-float--cloud" aria-hidden="true"><i class="fa-solid fa-cloud-arrow-up"></i></span>
        <span class="hero-orbit-dot hero-orbit-dot--one" aria-hidden="true"></span>
        <span class="hero-orbit-dot hero-orbit-dot--two" aria-hidden="true"></span>
        <div class="hero-browser">
          <div class="hero-browser-bar"><span></span><span></span><span></span><b>your-next-app.dev</b></div>
          <div class="hero-browser-content">
            <div class="hero-code">
              <span><i>01</i><b>const</b> app = createApp()</span>
              <span><i>02</i>app.<em>worksOffline</em> = true</span>
              <span><i>03</i><b>await</b> app.<em>sync()</em></span>
              <span><i>04</i><strong>✓</strong> Changes saved locally</span>
            </div>
            <div class="hero-preview">
              <span class="hero-preview-mark"><i class="fa-solid fa-layer-group"></i></span>
              <span class="hero-preview-line"></span>
              <span class="hero-preview-line hero-preview-line--short"></span>
              <span class="hero-preview-button"></span>
            </div>
          </div>
        </div>
        <div class="hero-laptop">
          <div class="hero-laptop-screen">
            <span class="hero-laptop-top"><i class="fa-solid fa-wifi"></i> Ready offline</span>
            <span class="hero-laptop-line"></span>
            <span class="hero-laptop-line hero-laptop-line--short"></span>
            <span class="hero-laptop-chart"><i></i><i></i><i></i><i></i><i></i></span>
          </div>
          <div class="hero-laptop-base"></div>
        </div>
        <div class="hero-phone">
          <span class="hero-phone-camera"></span>
          <span class="hero-phone-mark"><i class="fa-solid fa-bolt"></i></span>
          <span class="hero-phone-line"></span>
          <span class="hero-phone-line hero-phone-line--short"></span>
          <span class="hero-phone-button"></span>
        </div>
        <span class="hero-plant" aria-hidden="true"><i class="fa-solid fa-seedling"></i></span>
      </div>
    </div>
  </div>
</template>
