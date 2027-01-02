<script setup>
import HeroSection from '../components/home/HeroSection.vue'
import ToolsMarquee from '../components/common/ToolsMarquee.vue'
import BentoCard from '../components/common/BentoCard.vue'
import TestimonialCarousel from '../components/home/TestimonialCarousel.vue'
import CredentialViewer from '../components/home/CredentialViewer.vue'
import { useProjectModal } from '../composables/useProjectModal'
import { useNavigation } from '../composables/useNavigation'
import { ref } from 'vue'
import { credentials } from '../data/credentials-list.js'
import { services } from '../data/services'
import { CONTACT_AVAILABILITY } from '../data/contact'
import { projects } from '../data/projects'
import { featuredProjects } from '../data/featuredProjects'

const { open } = useProjectModal()
const { goTo } = useNavigation()

const credentialPreview = credentials.credentials.slice(0, 3)

// index of the credential shown in the lightbox, null when closed
const viewing = ref(null)

function viewCredential(i) {
  viewing.value = i
}

function openCredentials() {
  open(credentials)
}

function openFeatured(p) {
  const project = projects.find((item) => item.id === p.id)
  if (project) open(project)
}
</script>

<template>
  <section id="home">
    <HeroSection />

    <section class="about-overview" aria-labelledby="about-overview-title">
      <div class="about-overview-copy">
        <div class="eyebrow">01 — About</div>
        <h2 id="about-overview-title">Useful software, made with care.</h2>
        <p>I’m a Web &amp; System Developer focused on offline-first apps, system design, and custom solutions. I take projects from understanding the requirements through building and refining the experience.</p>
      </div>
      <dl class="about-overview-facts">
        <div>
          <dt>Focus</dt>
          <dd>Offline-first applications</dd>
        </div>
        <div>
          <dt>Available for</dt>
          <dd>{{ CONTACT_AVAILABILITY }}</dd>
        </div>
      </dl>
    </section>

    <div class="bento bento-home">
      <BentoCard area="projects" icon="fa-solid fa-diagram-project" eyebrow="Projects" :reveal-index="0">
        <h3>Real apps, working offline.</h3>
        <p>Offline-first web and mobile apps, with real databases and local storage behind them.</p>
        <ul class="shot-list">
          <li v-for="p in featuredProjects" :key="p.id">
            <button type="button" class="shot" @click="openFeatured(p)">
              <img :src="p.image" :alt="`${p.name} screenshot`" loading="lazy">
              <span class="shot-live" :class="{ 'is-offline': p.offline }">
                <i :class="p.offline ? 'fa-solid fa-wifi' : 'fa-solid fa-circle'"></i>
                {{ p.offline ? 'Offline' : p.badge }}
              </span>
              <span class="shot-meta">
                <b>{{ p.name }}</b>
                <small>{{ p.caption }}</small>
              </span>
            </button>
          </li>
        </ul>
        <div class="card-more">
          <button type="button" class="stat-link" @click="goTo('work')">
            View all projects <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </BentoCard>

      <BentoCard area="aibuilds" icon="fa-solid fa-sitemap" eyebrow="System design" :reveal-index="2">
        <h3>Requirements before code.</h3>
        <p>Solo research and system design — ERDs, DFDs, Use Case diagrams, and architecture — before a single feature gets built.</p>
        <div class="tag-row"><span>ERD</span><span>DFD</span><span>Use case</span><span>Class</span><span>Activity</span><span>Component</span><span>Sequence</span><span>State</span><span>Figma</span></div>
      </BentoCard>

      <BentoCard area="services" icon="fa-solid fa-layer-group" eyebrow="Services" :reveal-index="4">
        <h3>What you can hire me for</h3>
        <p>Four ways I usually work with clients and teams.</p>
        <div class="illus-frame">
          <svg viewBox="0 0 86 50" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
            <!-- spokes -->
            <rect class="px-march" x="22" y="24" width="6" height="2" fill="#171B24"/>
            <rect class="px-march" x="30" y="24" width="6" height="2" fill="#171B24"/>
            <rect class="px-march" x="50" y="24" width="6" height="2" fill="#171B24"/>
            <rect class="px-march" x="58" y="24" width="6" height="2" fill="#171B24"/>
            <rect class="px-march" x="35" y="24" width="2" height="4" fill="#171B24"/>
            <rect class="px-march" x="49" y="24" width="2" height="4" fill="#171B24"/>
            <rect class="px-march" x="41" y="24" width="4" height="2" fill="#171B24"/>

            <!-- nodes -->
            <rect class="px-pop" x="6" y="8" width="14" height="14" fill="#FFFDF8" stroke="#171B24" stroke-width="2"/>
            <rect class="px-pop" x="11" y="13" width="4" height="4" fill="#171B24"/>
            <rect class="px-pop" x="66" y="8" width="14" height="14" fill="#FFFDF8" stroke="#171B24" stroke-width="2"/>
            <rect class="px-pop" x="71" y="13" width="4" height="4" fill="#EE7B33"/>
            <rect class="px-pop" x="6" y="28" width="14" height="14" fill="#FFFDF8" stroke="#171B24" stroke-width="2"/>
            <rect class="px-pop" x="11" y="33" width="4" height="4" fill="#EE7B33"/>
            <rect class="px-pop" x="66" y="28" width="14" height="14" fill="#FFFDF8" stroke="#171B24" stroke-width="2"/>
            <rect class="px-pop" x="71" y="33" width="4" height="4" fill="#171B24"/>

            <!-- hub -->
            <rect class="px-hub" x="36" y="17" width="14" height="14" fill="#EE7B33" stroke="#171B24" stroke-width="2"/>
            <rect class="px-hub" x="40" y="21" width="6" height="6" fill="#FBE6D4"/>
          </svg>
        </div>
        <ul class="services-list">
          <li v-for="s in services" :key="s.label"><span>{{ s.label }}</span><span class="cred-issuer">{{ s.count }}</span></li>
        </ul>
      </BentoCard>

      <BentoCard area="testimonials" icon="fa-solid fa-quote-left" eyebrow="Testimonials" :reveal-index="5">
        <h3>What people say about the work</h3>
        <TestimonialCarousel />
      </BentoCard>
    </div>

    <ToolsMarquee />

    <div class="home-details-grid">
      <section class="b-card now-card" aria-labelledby="now-title">
        <div class="b-icon"><i class="fa-solid fa-sparkles"></i></div>
        <div class="b-eyebrow">Right now</div>
        <h2 id="now-title">A small snapshot of what I’m doing.</h2>
        <ul class="now-list">
          <li><span>Current focus</span><strong>Offline-first systems that stay useful without a connection.</strong></li>
          <li><span>Currently learning</span><strong>Better product polish, accessibility, and practical AI workflows.</strong></li>
          <li><span>Available for</span><strong>{{ CONTACT_AVAILABILITY }}</strong></li>
          <li><span>Latest shipped</span><strong>AgriLearnApp — an offline learning app for organic agriculture.</strong></li>
        </ul>
      </section>

      <section class="b-card timeline-card" aria-labelledby="timeline-title">
        <div class="b-icon"><i class="fa-solid fa-route"></i></div>
        <div class="b-eyebrow">The path so far</div>
        <h2 id="timeline-title">Learning by building real things.</h2>
        <ol class="timeline">
          <li>
            <span class="timeline-mark">01</span>
            <div><strong>Education</strong><span>Built the foundation in web, mobile, databases, and system analysis.</span></div>
          </li>
          <li>
            <span class="timeline-mark">02</span>
            <div><strong>Freelance &amp; client work</strong><span>Turned briefs into focused websites, internal tools, and custom workflows.</span></div>
          </li>
          <li>
            <span class="timeline-mark">03</span>
            <div><strong>Major projects</strong><span>Shipped attendance, learning, mapping, relief, and agriculture systems.</span></div>
          </li>
          <li>
            <span class="timeline-mark">04</span>
            <div><strong>Certifications</strong><span>Certified Cloud System Analyst, plus workplace and innovation experience.</span></div>
          </li>
        </ol>
      </section>

      <BentoCard
        icon="fa-solid fa-award"
        eyebrow="Credentials"
        clickable
        class="credentials-detail-card"
        :reveal-index="6"
        @click="openCredentials"
      >
        <h3>Certificates &amp; recognitions</h3>
        <div class="cred-thumbs">
          <button
            v-for="(c, i) in credentialPreview"
            :key="c.title"
            type="button"
            class="cred-thumb"
            :title="`View ${c.title}`"
            @click.stop="viewCredential(i)"
          >
            <img :src="c.image" :alt="`${c.title} certificate`" loading="lazy">
            <span class="cred-thumb-zoom"><i class="fa-solid fa-magnifying-glass-plus"></i></span>
          </button>
        </div>
        <ul class="services-list">
          <li v-for="(c, i) in credentialPreview" :key="c.title">
            <button type="button" class="cred-row" @click.stop="viewCredential(i)">
              <span>{{ c.title }}</span>
              <span class="cred-issuer">{{ c.issuer }}</span>
              <i class="fa-solid fa-magnifying-glass-plus cred-row-icon"></i>
            </button>
          </li>
        </ul>
        <div class="card-more">
          <button type="button" class="stat-link" @click.stop="openCredentials">
            View all credentials <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </BentoCard>
    </div>

    <CredentialViewer :items="credentials.credentials" :index="viewing" @close="viewing = null" />
  </section>
</template>
