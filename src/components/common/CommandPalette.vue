<script setup>
import { ref, computed, nextTick, watch } from 'vue'
import { useCommandPalette } from '../../composables/useCommandPalette'
import { useFocusTrap } from '../../composables/useFocusTrap'
import { useNavigation } from '../../composables/useNavigation'
import { commands, CONTACT_EMAIL } from '../../data/commands'

const { state, close } = useCommandPalette()
const { goTo } = useNavigation()

const query = ref('')
const selectedIndex = ref(0)
const commandMessage = ref('')
const inputEl = ref(null)
const panelRef = ref(null)
useFocusTrap(computed(() => state.isOpen), panelRef)

const filtered = computed(() =>
  commands.filter((c) => c.label.toLowerCase().includes(query.value.toLowerCase()))
)

watch(filtered, () => {
  selectedIndex.value = 0
})

watch(
  () => state.isOpen,
  async (isOpen) => {
    if (isOpen) {
      query.value = ''
      commandMessage.value = ''
      await nextTick()
      inputEl.value?.focus()
    }
  }
)

function onInputKeydown(e) {
  if (!filtered.value.length) return
  if (e.key === 'ArrowDown') {
    e.preventDefault()
    selectedIndex.value = (selectedIndex.value + 1) % filtered.value.length
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    selectedIndex.value = (selectedIndex.value - 1 + filtered.value.length) % filtered.value.length
  } else if (e.key === 'Enter') {
    e.preventDefault()
    runCommand(filtered.value[selectedIndex.value])
  }
}

async function runCommand(cmd) {
  switch (cmd.type) {
    case 'page':
      goTo(cmd.target)
      close()
      break
    case 'copyEmail':
      try {
        if (!navigator.clipboard?.writeText) throw new Error('Clipboard access is unavailable')
        await navigator.clipboard.writeText(CONTACT_EMAIL)
        commandMessage.value = 'Email address copied.'
      } catch {
        commandMessage.value = `Could not copy the address. Email: ${CONTACT_EMAIL}`
      }
      break
    case 'resume':
      window.dispatchEvent(new CustomEvent('resume-open'))
      close()
      break
    case 'link':
      window.open(cmd.target, '_blank', 'noopener,noreferrer')
      close()
      break
  }
}
</script>

<template>
  <div v-if="state.isOpen" class="cmdk-backdrop" @click.self="close">
    <section ref="panelRef" class="cmdk-panel" role="dialog" aria-modal="true" aria-label="Command palette">
      <div class="cmdk-input-row">
        <i class="fa-solid fa-magnifying-glass"></i>
        <input
          ref="inputEl"
          v-model="query"
          type="text"
          role="combobox"
          aria-label="Search commands"
          aria-autocomplete="list"
          aria-haspopup="listbox"
          aria-expanded="true"
          aria-controls="command-list"
          :aria-activedescendant="filtered.length ? `command-option-${selectedIndex}` : undefined"
          placeholder="Jump to a page or action…"
          autocomplete="off"
          @keydown="onInputKeydown"
        >
      </div>
      <div id="command-list" class="cmdk-list" role="listbox" aria-label="Commands">
        <div
          v-for="(cmd, i) in filtered"
          :key="cmd.label"
          :id="`command-option-${i}`"
          class="cmdk-item"
          role="option"
          :aria-selected="i === selectedIndex"
          :class="{ hi: i === selectedIndex }"
          @mousemove="selectedIndex = i"
          @click="runCommand(cmd)"
        >
          <i :class="cmd.icon"></i>
          <span>{{ cmd.label }}</span>
          <span class="cmdk-sub">{{ cmd.sub }}</span>
        </div>
      </div>
      <p v-if="!filtered.length" class="cmdk-empty" role="status">No matches</p>
      <p v-if="commandMessage" class="cmdk-status" role="status">{{ commandMessage }}</p>
      <button type="button" class="cmdk-close" aria-label="Close command palette" @click="close">
        <i class="fa-solid fa-xmark" aria-hidden="true"></i>
      </button>
    </section>
  </div>
</template>
