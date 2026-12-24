<template>
  <div class="ot-tools">
    <div class="ot-tools-bar">
      <label class="ot-search">
        <span aria-hidden="true">⌕</span>
        <input
          v-model="query"
          type="search"
          placeholder="搜索工具箱 / CLI / 能力…"
          autocomplete="off"
          aria-label="搜索工具箱"
        >
      </label>
    </div>

    <div class="ot-filters" role="group" aria-label="按领域筛选">
      <button
        v-for="c in chips"
        :key="c.id"
        type="button"
        class="ot-chip"
        :class="{ active: filter === c.id }"
        @click="filter = c.id"
      >
        {{ c.label }}<b v-if="c.id === 'all'">{{ toolboxes.length }}</b>
      </button>
    </div>

    <div class="ot-grid">
      <article
        v-for="t in filtered"
        :key="t.name"
        class="ot-card"
        :class="{ planned: t.status === 'planned' }"
      >
        <div class="ot-card-top">
          <span class="ot-cat">{{ t.catLabel }}</span>
          <span class="ot-ver" :class="t.status">{{ t.version }}</span>
        </div>
        <h3>{{ t.name }}</h3>
        <p class="ot-repo">
          <span>otoolkit/<strong>{{ t.repo }}</strong></span>
          <span>CLI <code>{{ t.cli }}</code></span>
        </p>
        <p class="ot-desc">{{ t.desc }}</p>
        <ul class="ot-tags">
          <li v-for="tag in t.tags" :key="tag">{{ tag }}</li>
        </ul>
        <p class="ot-meta">前缀 <code>{{ t.prefix }}</code> · API <code>{{ t.api }}</code></p>
        <div class="ot-actions">
          <template v-if="t.status !== 'planned'">
            <a
              v-for="l in t.links"
              :key="l.href"
              :href="l.href"
              target="_blank"
              rel="noopener"
            >{{ l.label }}</a>
            <button type="button" class="ot-copy-btn" @click="copy(t.install)">复制安装命令</button>
          </template>
          <span v-else class="ot-muted">规划中 · 尚未创建仓库</span>
        </div>
      </article>
    </div>

    <p v-if="filtered.length === 0" class="ot-empty">没有匹配的工具箱，换个关键词试试。</p>
    <div class="ot-toast" :class="{ show: toastShow }" role="status" aria-live="polite">{{ toastText }}</div>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'
import { categories, toolboxes } from '../data/toolboxes.js'

const filter = ref('all')
const query = ref('')
const toastText = ref('')
const toastShow = ref(false)
let toastTimer = null

const chips = computed(() =>
  categories.filter((c) => c.id !== 'planned' || toolboxes.some((t) => t.status === 'planned')),
)

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return toolboxes.filter((t) => {
    const okFilter =
      filter.value === 'all' ||
      (filter.value === 'planned' ? t.status === 'planned' : t.cat === filter.value)
    const okQuery = !q || t.keywords.toLowerCase().includes(q)
    return okFilter && okQuery
  })
})

function showToast(text) {
  toastText.value = text
  toastShow.value = true
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastShow.value = false
  }, 1800)
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea')
  ta.value = text
  ta.setAttribute('readonly', '')
  ta.style.position = 'fixed'
  ta.style.opacity = '0'
  document.body.appendChild(ta)
  ta.select()
  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  }
  document.body.removeChild(ta)
  return ok
}

async function copy(text) {
  if (!text) return
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      showToast('已复制到剪贴板')
      return
    } catch {
      showToast(fallbackCopy(text) ? '已复制到剪贴板' : '复制失败，请手动复制')
      return
    }
  }
  showToast(fallbackCopy(text) ? '已复制到剪贴板' : '复制失败，请手动复制')
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>
