<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import VPNav from 'vitepress/dist/client/theme-default/components/VPNav.vue'
import { roadmapsById } from './roadmaps/registry'

const defaultGridPosition = {
  '--zz-grid-x': '73%',
  '--zz-grid-y': '45%',
}

const heroStyle = ref({ ...defaultGridPosition })

function updateGridHover(event: PointerEvent) {
  if (event.pointerType === 'touch') return

  const hero = event.currentTarget as HTMLElement
  const bounds = hero.getBoundingClientRect()
  const x = ((event.clientX - bounds.left) / bounds.width) * 100
  const y = ((event.clientY - bounds.top) / bounds.height) * 100

  heroStyle.value = {
    '--zz-grid-x': `${x}%`,
    '--zz-grid-y': `${y}%`,
  }
}

function resetGridHover() {
  heroStyle.value = { ...defaultGridPosition }
}

interface ProgressSummary {
  done: number
  total: number
}

const progressByRoadmap = ref<Record<string, ProgressSummary>>({})

function readLocalRoadmapProgress() {
  if (typeof window === 'undefined') return
  const next: Record<string, ProgressSummary> = {}

  for (const [id, graph] of roadmapsById.entries()) {
    const trackable = graph.nodes.filter((n) => n.kind === 'main' || n.kind === 'branch')
    const trackableIds = new Set(trackable.map((n) => n.id))
    let done = 0
    try {
      const saved = window.localStorage.getItem(`zzuli-roadmap:${graph.storageKey}:v3`)
      const parsed = saved ? JSON.parse(saved) : []
      if (Array.isArray(parsed)) {
        done = parsed.filter((item): item is string => typeof item === 'string' && trackableIds.has(item)).length
      }
    } catch {
      done = 0
    }
    if (done > 0) next[id] = { done, total: trackable.length }
  }

  progressByRoadmap.value = next
}

onMounted(readLocalRoadmapProgress)

const totalDone = computed(() =>
  Object.values(progressByRoadmap.value).reduce((sum, item) => sum + item.done, 0),
)

const indexGroups: Array<{
  title: string
  items: Array<{ label: string; link: string; roadmapId?: string }>
}> = [
  {
    title: '起步',
    items: [
      { label: '简介', link: '/getting-started/introduction' },
      { label: '如何使用', link: '/getting-started/how-to-use' },
      { label: '开发者基础', link: '/getting-started/developer-basics' },
      { label: 'Computer Science', link: '/getting-started/computer-science', roadmapId: 'computer-science' },
    ],
  },
  {
    title: '开发方向',
    items: [
      { label: 'Frontend', link: '/directions/frontend', roadmapId: 'frontend' },
      { label: 'Backend', link: '/directions/backend', roadmapId: 'backend' },
      { label: 'Full Stack', link: '/directions/full-stack', roadmapId: 'full-stack' },
      { label: 'DevOps', link: '/directions/devops', roadmapId: 'devops' },
      { label: 'Game Developer', link: '/directions/game-developer', roadmapId: 'game-developer' },
      { label: 'Embedded', link: '/directions/embedded', roadmapId: 'embedded' },
      { label: 'Cyber Security', link: '/directions/cyber-security', roadmapId: 'cyber-security' },
    ],
  },
  {
    title: 'AI & Data',
    items: [
      { label: 'AI Engineer', link: '/ai-data/ai-engineer', roadmapId: 'ai-engineer' },
      { label: 'AI Agents', link: '/ai-data/ai-agents', roadmapId: 'ai-agents' },
      { label: 'Data Science', link: '/ai-data/data-science', roadmapId: 'data-science' },
    ],
  },
  {
    title: '编程语言',
    items: [
      { label: 'Python', link: '/languages/python', roadmapId: 'python' },
      { label: 'JavaScript', link: '/languages/javascript', roadmapId: 'javascript' },
      { label: 'TypeScript', link: '/languages/typescript', roadmapId: 'typescript' },
      { label: 'Java', link: '/languages/java', roadmapId: 'java' },
      { label: 'C', link: '/languages/c', roadmapId: 'c' },
      { label: 'C++', link: '/languages/cpp', roadmapId: 'cpp' },
      { label: 'Go', link: '/languages/go', roadmapId: 'go' },
      { label: 'Rust', link: '/languages/rust', roadmapId: 'rust' },
    ],
  },
  {
    title: '核心技能',
    items: [
      { label: 'Git & GitHub', link: '/core-skills/git-github', roadmapId: 'git-github' },
      { label: 'Linux', link: '/core-skills/linux', roadmapId: 'linux' },
      { label: 'SQL', link: '/core-skills/sql', roadmapId: 'sql' },
      { label: 'HTTP', link: '/core-skills/http', roadmapId: 'http' },
      { label: 'Docker', link: '/core-skills/docker', roadmapId: 'docker' },
      { label: 'Bash', link: '/core-skills/bash', roadmapId: 'bash' },
      { label: 'HTML & CSS', link: '/core-skills/html-css', roadmapId: 'html-css' },
    ],
  },
  {
    title: '求职与资料',
    items: [
      { label: '简历怎么写', link: '/career/resume' },
      { label: '面试准备', link: '/career/interview' },
      { label: '实习与校招', link: '/career/internship' },
      { label: '刷题指南', link: '/career/leetcode' },
      { label: '书籍推荐', link: '/resources/books' },
      { label: '网站与课程', link: '/resources/websites' },
      { label: '工具清单', link: '/resources/tools' },
    ],
  },
]
</script>

<template>
  <div class="zz-home">
    <VPNav />
    <main>
      <section
        class="zz-hero"
        :style="heroStyle"
        aria-labelledby="home-title"
        @pointermove="updateGridHover"
        @pointerleave="resetGridHover"
      >
        <div class="zz-hero-copy">
          <h1 id="home-title">从 0 到 1 的 <br /> CS 学习指南</h1>
          <p class="zz-hero-summary">
            一份面向学生的开发学习路线图：明确方向，打好基础，学好开发如此简单。-- The Gift for beginners
          </p>
          <div class="zz-hero-actions">
            <a class="zz-primary-action" :href="withBase('/getting-started/introduction')">开始探索</a>
            <a
              class="zz-github-action"
              href="https://github.com/zzuli-dev/learn"
              target="_blank"
              rel="noreferrer"
            >
              <span class="vpi-social-github" style="--icon: url('https://api.iconify.design/simple-icons/github.svg');" />
              GitHub
            </a>
          </div>
        </div>
        <figure class="zz-hero-figure">
          <img
            :src="withBase('/lum/lum-standing-small.png')"
            alt="Lum 拿着学习路线图与笔记本，准备开始探索"
            width="480"
            height="720"
          >
        </figure>
      </section>

      <section class="zz-index" aria-labelledby="index-title">
        <div class="zz-index-head">
          <h2 id="index-title">目录</h2>
          <p v-if="totalDone > 0" class="zz-index-progress" aria-live="polite">
            已记录 {{ totalDone }} 项进度
          </p>
        </div>

        <dl class="zz-index-list">
          <div v-for="group in indexGroups" :key="group.title" class="zz-index-row">
            <dt>{{ group.title }}</dt>
            <dd>
              <a
                v-for="item in group.items"
                :key="item.link"
                class="zz-index-link"
                :href="withBase(item.link)"
              >
                <span>{{ item.label }}</span>
                <small v-if="item.roadmapId && progressByRoadmap[item.roadmapId]">
                  {{ progressByRoadmap[item.roadmapId].done }}/{{ progressByRoadmap[item.roadmapId].total }}
                </small>
              </a>
            </dd>
          </div>
        </dl>
      </section>
    </main>

    <footer class="zz-home-footer">
      <p>ZZULI.dev · CC BY-SA 4.0 & MIT</p>
      <nav aria-label="底部链接">
        <a href="https://zzuli.dev" target="_blank" rel="noreferrer">校友社区</a>
        <a :href="withBase('/roadmap-editor')">路线图编辑器</a>
        <a :href="withBase('/contributing/guide')">参与贡献</a>
        <a :href="withBase('/more')">加入社区</a>
      </nav>
    </footer>
  </div>
</template>
