<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import type {
  RoadmapChoice,
  RoadmapEdge,
  RoadmapGraph,
  RoadmapHandle,
  RoadmapNode,
  RoadmapResourceType,
} from './roadmaps/types'

const props = defineProps<{ graph: RoadmapGraph }>()

type Point = { x: number; y: number }

const completedIds = ref(new Set<string>())
const activeNodeId = ref<string | null>(null)
const isMounted = ref(false)
const canvasElement = ref<HTMLElement | null>(null)
const canvasScale = ref(1)
let resizeObserver: ResizeObserver | undefined

const storageName = computed(() => `zzuli-roadmap:${props.graph.storageKey}:v3`)
const nodesById = computed(() => new Map(props.graph.nodes.map((node) => [node.id, node])))
const rootNode = computed(() => props.graph.nodes.find((node) => node.kind === 'root'))
const trackableNodes = computed(() =>
  props.graph.nodes.filter((node) => node.kind === 'main' || node.kind === 'branch'),
)
const trackableIds = computed(() => new Set(trackableNodes.value.map((node) => node.id)))
const completedCount = computed(
  () => trackableNodes.value.filter((node) => completedIds.value.has(node.id)).length,
)
const progressPercent = computed(() =>
  trackableNodes.value.length === 0
    ? 0
    : Math.round((completedCount.value / trackableNodes.value.length) * 100),
)
const hasRecommendedChoice = computed(() =>
  props.graph.nodes.some((node) => node.choice === 'recommended'),
)
const hasAlternativeChoice = computed(() =>
  props.graph.nodes.some((node) => node.choice === 'alternative'),
)
const hasAnyChoice = computed(() => hasRecommendedChoice.value || hasAlternativeChoice.value)

const mainNodes = computed(() => {
  const root = rootNode.value
  if (!root) return []

  const ordered = [root]
  const seen = new Set([root.id])
  let currentId = root.id

  while (true) {
    const edge = props.graph.edges.find(
      (candidate) => candidate.kind === 'main' && candidate.source === currentId,
    )
    const next = edge ? nodesById.value.get(edge.target) : undefined
    if (!next || seen.has(next.id)) break

    ordered.push(next)
    seen.add(next.id)
    currentId = next.id
  }

  const unconnectedMainNodes = props.graph.nodes
    .filter((node) => node.kind === 'main' && !seen.has(node.id))
    .sort((left, right) => left.position.y - right.position.y)
  ordered.push(...unconnectedMainNodes)

  return ordered
})

const branchesByParent = computed(() => {
  const branches = new Map<string, RoadmapNode[]>()

  for (const edge of props.graph.edges) {
    if (edge.kind !== 'branch') continue
    const node = nodesById.value.get(edge.target)
    if (!node || node.kind !== 'branch') continue
    const current = branches.get(edge.source) ?? []
    current.push(node)
    branches.set(edge.source, current)
  }

  return branches
})

const parentByBranch = computed(() => {
  const map = new Map<string, RoadmapNode>()
  for (const edge of props.graph.edges) {
    if (edge.kind !== 'branch') continue
    const parent = nodesById.value.get(edge.source)
    if (parent) map.set(edge.target, parent)
  }
  return map
})

const orderedTrackableNodes = computed(() => {
  const ordered: RoadmapNode[] = []
  const seen = new Set<string>()
  for (const main of mainNodes.value) {
    if (main.kind === 'main' && !seen.has(main.id)) {
      ordered.push(main)
      seen.add(main.id)
    }
    const children = branchesByParent.value.get(main.id) ?? []
    for (const branch of children) {
      if (!seen.has(branch.id)) {
        ordered.push(branch)
        seen.add(branch.id)
      }
    }
  }
  for (const node of trackableNodes.value) {
    if (!seen.has(node.id)) ordered.push(node)
  }
  return ordered
})

const activeNode = computed(() =>
  activeNodeId.value ? nodesById.value.get(activeNodeId.value) ?? null : null,
)
const activeNodeIndex = computed(() =>
  activeNode.value
    ? orderedTrackableNodes.value.findIndex((node) => node.id === activeNode.value?.id)
    : -1,
)
const prevTrackableNode = computed(() =>
  activeNodeIndex.value > 0 ? orderedTrackableNodes.value[activeNodeIndex.value - 1] : null,
)
const nextTrackableNode = computed(() =>
  activeNodeIndex.value >= 0 && activeNodeIndex.value < orderedTrackableNodes.value.length - 1
    ? orderedTrackableNodes.value[activeNodeIndex.value + 1]
    : null,
)
const activeParentNode = computed(() =>
  activeNode.value ? parentByBranch.value.get(activeNode.value.id) ?? null : null,
)
const activeChildNodes = computed(() =>
  activeNode.value ? branchesByParent.value.get(activeNode.value.id) ?? [] : [],
)

const sceneStyle = computed(() => ({
  width: `${props.graph.viewport.width}px`,
  height: `${props.graph.viewport.height}px`,
  transform: `scale(${canvasScale.value})`,
}))

const canvasStyle = computed(() => ({
  height: `${props.graph.viewport.height * canvasScale.value}px`,
}))

const desktopEdges = computed(() =>
  props.graph.edges
    .map((edge) => ({ edge, path: edgePath(edge) }))
    .filter((item): item is { edge: RoadmapEdge; path: string } => Boolean(item.path)),
)

function isCompleted(id: string) {
  return completedIds.value.has(id)
}

function toggleNode(id: string) {
  if (!trackableIds.value.has(id)) return

  const next = new Set(completedIds.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  completedIds.value = next
}

function handleNodeClick(node: RoadmapNode, event: MouseEvent) {
  if (node.kind === 'root' || node.kind === 'note') return
  if (event.shiftKey) {
    toggleNode(node.id)
    return
  }
  activeNodeId.value = node.id
}

function closeDrawer() {
  activeNodeId.value = null
}

function selectNodeById(id: string) {
  if (nodesById.value.has(id)) activeNodeId.value = id
}

function resetProgress() {
  if (typeof window === 'undefined') return
  if (!window.confirm('确认重置本地学习进度吗？此操作无法恢复。')) return
  completedIds.value = new Set()
}

function choiceLabel(choice?: RoadmapChoice) {
  if (choice === 'recommended') return '推荐路线'
  if (choice === 'alternative') return '替代选择'
  return ''
}

function resourceTypeLabel(type?: RoadmapResourceType) {
  if (type === 'doc') return '官方文档'
  if (type === 'course') return '公开课'
  if (type === 'practice') return '互动练习'
  if (type === 'article') return '精选文章'
  if (type === 'tool') return '工具'
  return '参考资料'
}

function isExternalUrl(url: string) {
  return /^https?:\/\//.test(url)
}

function resolveUrl(url: string) {
  return isExternalUrl(url) ? url : withBase(url)
}

function nodeDimensions(node: RoadmapNode) {
  if (node.kind === 'root') return { width: 180, height: 56 }
  if (node.kind === 'main') return { width: 168, height: 48 }
  if (node.kind === 'branch') return { width: 150, height: 44 }
  return { width: 208, height: 48 }
}

function pointAt(node: RoadmapNode, handle: RoadmapHandle): Point {
  const { width, height } = nodeDimensions(node)
  const { x, y } = node.position

  return {
    top: { x, y: y - height / 2 },
    right: { x: x + width / 2, y },
    bottom: { x, y: y + height / 2 },
    left: { x: x - width / 2, y },
  }[handle]
}

function round(point: Point) {
  return { x: Math.round(point.x * 10) / 10, y: Math.round(point.y * 10) / 10 }
}

function mainPath(start: Point, end: Point, bend?: number) {
  const from = round(start)
  const to = round(end)
  if (from.x === to.x) return `M ${from.x} ${from.y} V ${to.y}`

  const middleY = bend ?? Math.round(((from.y + to.y) / 2) * 10) / 10
  return `M ${from.x} ${from.y} V ${middleY} H ${to.x} V ${to.y}`
}

function branchPath(start: Point, end: Point) {
  const from = round(start)
  const to = round(end)
  const direction = to.x > from.x ? 1 : -1
  const distance = Math.max(30, Math.abs(to.x - from.x) * 0.44)
  const firstControlX = Math.round((from.x + direction * distance) * 10) / 10
  const secondControlX = Math.round((to.x - direction * distance) * 10) / 10

  return `M ${from.x} ${from.y} C ${firstControlX} ${from.y} ${secondControlX} ${to.y} ${to.x} ${to.y}`
}

function edgePath(edge: RoadmapEdge) {
  const source = nodesById.value.get(edge.source)
  const target = nodesById.value.get(edge.target)
  if (!source || !target) return ''

  const start = pointAt(source, edge.sourceHandle ?? (edge.kind === 'main' ? 'bottom' : 'right'))
  const end = pointAt(target, edge.targetHandle ?? (edge.kind === 'main' ? 'top' : 'left'))

  return edge.kind === 'main' ? mainPath(start, end, edge.bend) : branchPath(start, end)
}

function nodeStyle(node: RoadmapNode) {
  return { left: `${node.position.x}px`, top: `${node.position.y}px` }
}

function updateCanvasScale() {
  const width = canvasElement.value?.clientWidth ?? props.graph.viewport.width
  canvasScale.value = Math.min(1, width / props.graph.viewport.width)
}

function loadProgress() {
  if (typeof window === 'undefined') return
  try {
    const saved = window.localStorage.getItem(storageName.value)
    const ids = saved ? JSON.parse(saved) : []
    if (Array.isArray(ids)) {
      completedIds.value = new Set(
        ids.filter((id): id is string => typeof id === 'string' && trackableIds.value.has(id)),
      )
      return
    }
  } catch {
    // Ignore malformed or unavailable local storage.
  }
  completedIds.value = new Set()
}

function persistProgress(ids: Set<string>) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(storageName.value, JSON.stringify([...ids]))
  } catch {
    // Progress is an optional local enhancement.
  }
}

function onWindowKeydown(event: KeyboardEvent) {
  if (!activeNode.value) return
  if (event.key === 'Escape') {
    closeDrawer()
  } else if (event.key === 'ArrowLeft' && prevTrackableNode.value) {
    event.preventDefault()
    activeNodeId.value = prevTrackableNode.value.id
  } else if (event.key === 'ArrowRight' && nextTrackableNode.value) {
    event.preventDefault()
    activeNodeId.value = nextTrackableNode.value.id
  }
}

onMounted(() => {
  isMounted.value = true
  loadProgress()
  resizeObserver = new ResizeObserver(updateCanvasScale)
  if (canvasElement.value) resizeObserver.observe(canvasElement.value)
  updateCanvasScale()
  window.addEventListener('keydown', onWindowKeydown)
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', onWindowKeydown)
  }
})

watch(storageName, () => {
  activeNodeId.value = null
  loadProgress()
})
watch(completedIds, persistProgress)
</script>

<template>
  <section class="roadmap-tree" :aria-label="`${graph.title}学习路线`">
    <header class="roadmap-tree__header">
      <div class="roadmap-tree__status">
        <p class="roadmap-tree__progress" aria-live="polite">
          已完成 <strong>{{ completedCount }}</strong> / {{ trackableNodes.length }}
          <span class="roadmap-tree__percent">{{ progressPercent }}%</span>
        </p>
        <div
          class="roadmap-tree__bar"
          role="progressbar"
          :aria-valuenow="progressPercent"
          aria-valuemin="0"
          aria-valuemax="100"
          :aria-label="`${graph.title}完成进度 ${progressPercent}%`"
        >
          <span class="roadmap-tree__bar-fill" :style="{ width: `${progressPercent}%` }" />
        </div>
        <p class="roadmap-tree__hint">点击节点查看要点与资料 · Shift + 点击快捷勾选</p>
      </div>

      <div class="roadmap-tree__meta">
        <ul v-if="hasAnyChoice" class="roadmap-tree__legend" aria-label="路线标记说明">
          <li v-if="hasRecommendedChoice" class="roadmap-tree__legend--recommended">
            <span class="roadmap-choice-marker" aria-hidden="true">✓</span>
            <span>推荐路线</span>
          </li>
          <li v-if="hasAlternativeChoice" class="roadmap-tree__legend--alternative">
            <span class="roadmap-choice-marker" aria-hidden="true">✓</span>
            <span>替代选择</span>
          </li>
        </ul>
        <button
          class="roadmap-tree__clear"
          type="button"
          :disabled="completedCount === 0"
          title="重置本地进度"
          aria-label="重置本地进度"
          @click="resetProgress"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M3 12a9 9 0 1 0 3-6.7" />
            <path d="M3 3v6h6" />
          </svg>
          <span>重置</span>
        </button>
      </div>
    </header>

    <div ref="canvasElement" class="roadmap-canvas" :style="canvasStyle">
      <div class="roadmap-canvas__scene" :style="sceneStyle">
        <svg
          class="roadmap-canvas__connectors"
          :width="graph.viewport.width"
          :height="graph.viewport.height"
          :viewBox="`0 0 ${graph.viewport.width} ${graph.viewport.height}`"
          aria-hidden="true"
        >
          <path
            v-for="{ edge, path } in desktopEdges"
            :key="edge.id"
            :class="`roadmap-canvas__path--${edge.kind}`"
            :d="path"
          />
        </svg>

        <template v-for="node in graph.nodes" :key="node.id">
          <p v-if="node.kind === 'note'" class="roadmap-note" :style="nodeStyle(node)">
            {{ node.label }}
          </p>
          <button
            v-else
            class="roadmap-node"
            :class="[
              `roadmap-node--${node.kind}`,
              {
                'is-completed': isCompleted(node.id),
                'is-selected': activeNodeId === node.id,
                'has-choice': node.choice,
              },
            ]"
            :style="nodeStyle(node)"
            type="button"
            :disabled="node.kind === 'root'"
            :aria-expanded="node.kind === 'root' ? undefined : activeNodeId === node.id"
            :aria-label="
              node.kind === 'root'
                ? node.label
                : `${node.label}，${isCompleted(node.id) ? '已完成' : '未完成'}，点击查看详情，按住 Shift 点击切换完成状态`
            "
            @click="handleNodeClick(node, $event)"
          >
            <span>{{ node.label }}</span>
            <span
              v-if="node.choice"
              class="roadmap-choice-marker roadmap-node__choice"
              :class="[
                `roadmap-node__choice--${node.choice}`,
                `roadmap-node__choice--${node.choicePosition ?? 'right'}`,
              ]"
              :aria-label="choiceLabel(node.choice)"
            >
              ✓
            </span>
            <span v-if="node.kind !== 'root'" class="roadmap-node__tooltip" aria-hidden="true">
              {{ isCompleted(node.id) ? '已完成 · 查看详情' : '点击查看详情' }}
            </span>
          </button>
        </template>
      </div>
    </div>

    <div class="roadmap-mobile">
      <ol class="roadmap-mobile__main">
        <li v-for="node in mainNodes" :key="node.id" class="roadmap-mobile__step">
          <button
            class="roadmap-node"
            :class="[
              `roadmap-node--${node.kind}`,
              { 'is-completed': isCompleted(node.id), 'is-selected': activeNodeId === node.id },
            ]"
            type="button"
            :disabled="node.kind === 'root'"
            @click="handleNodeClick(node, $event)"
          >
            <span>{{ node.label }}</span>
          </button>
          <ul v-if="branchesByParent.get(node.id)?.length" class="roadmap-mobile__branches">
            <li v-for="branch in branchesByParent.get(node.id)" :key="branch.id">
              <button
                class="roadmap-node roadmap-node--branch"
                :class="{
                  'is-completed': isCompleted(branch.id),
                  'is-selected': activeNodeId === branch.id,
                  'has-choice': branch.choice,
                }"
                type="button"
                @click="handleNodeClick(branch, $event)"
              >
                <span>{{ branch.label }}</span>
                <span
                  v-if="branch.choice"
                  class="roadmap-choice-marker roadmap-node__choice"
                  :class="[
                    `roadmap-node__choice--${branch.choice}`,
                    `roadmap-node__choice--${branch.choicePosition ?? 'right'}`,
                  ]"
                >
                  ✓
                </span>
              </button>
            </li>
          </ul>
        </li>
      </ol>
    </div>

    <Teleport v-if="isMounted" to="body">
      <Transition name="roadmap-drawer">
        <div
          v-if="activeNode"
          class="roadmap-drawer-backdrop"
          role="presentation"
          @click.self="closeDrawer"
        >
          <aside
            class="roadmap-drawer"
            role="dialog"
            aria-modal="true"
            :aria-labelledby="`roadmap-drawer-title-${activeNode.id}`"
          >
            <header class="roadmap-drawer__head">
              <div class="roadmap-drawer__badges">
                <span
                  class="roadmap-drawer__badge"
                  :class="`roadmap-drawer__badge--${activeNode.kind}`"
                >
                  {{ activeNode.kind === 'main' ? '主线里程碑' : '分支主题' }}
                </span>
                <span
                  v-if="activeNode.choice"
                  class="roadmap-drawer__badge"
                  :class="`roadmap-drawer__badge--${activeNode.choice}`"
                >
                  {{ choiceLabel(activeNode.choice) }}
                </span>
              </div>
              <button
                class="roadmap-drawer__close"
                type="button"
                aria-label="关闭节点详情"
                @click="closeDrawer"
              >
                ×
              </button>
            </header>

            <div class="roadmap-drawer__body">
              <button
                v-if="activeParentNode"
                class="roadmap-drawer__parent"
                type="button"
                @click="selectNodeById(activeParentNode.id)"
              >
                ← 所属阶段：{{ activeParentNode.label }}
              </button>

              <h3 :id="`roadmap-drawer-title-${activeNode.id}`" class="roadmap-drawer__title">
                {{ activeNode.label }}
              </h3>

              <button
                class="roadmap-drawer__toggle"
                :class="{ 'is-done': isCompleted(activeNode.id) }"
                type="button"
                @click="toggleNode(activeNode.id)"
              >
                <span class="roadmap-drawer__toggle-icon" aria-hidden="true">
                  {{ isCompleted(activeNode.id) ? '✓' : '' }}
                </span>
                <span>{{ isCompleted(activeNode.id) ? '已完成 · 点击取消标记' : '标记为已完成' }}</span>
              </button>

              <section class="roadmap-drawer__section">
                <h4>核心要点</h4>
                <p class="roadmap-drawer__summary">
                  {{
                    activeNode.summary ||
                    '建议结合本页分阶段指南与实践任务推进该节点，完成后点击上方按钮记录学习进度。'
                  }}
                </p>
              </section>

              <section v-if="activeNode.link" class="roadmap-drawer__section">
                <h4>站内专题文档</h4>
                <a class="roadmap-drawer__doc-card" :href="withBase(activeNode.link)" @click="closeDrawer">
                  <div>
                    <strong>深入阅读完整专题路线</strong>
                    <span>{{ activeNode.link }}</span>
                  </div>
                  <span aria-hidden="true">→</span>
                </a>
              </section>

              <section v-if="activeChildNodes.length" class="roadmap-drawer__section">
                <h4>本阶段包含主题（{{ activeChildNodes.filter((n) => isCompleted(n.id)).length }} / {{ activeChildNodes.length }}）</h4>
                <ul class="roadmap-drawer__children">
                  <li v-for="child in activeChildNodes" :key="child.id">
                    <button
                      class="roadmap-drawer__child-check"
                      :class="{ 'is-done': isCompleted(child.id) }"
                      type="button"
                      :aria-label="`${child.label}，切换完成状态`"
                      @click="toggleNode(child.id)"
                    >
                      {{ isCompleted(child.id) ? '✓' : '' }}
                    </button>
                    <button
                      class="roadmap-drawer__child-open"
                      :class="{ 'is-done': isCompleted(child.id) }"
                      type="button"
                      @click="selectNodeById(child.id)"
                    >
                      <span>{{ child.label }}</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </li>
                </ul>
              </section>

              <section v-if="activeNode.resources?.length" class="roadmap-drawer__section">
                <h4>精选学习资源</h4>
                <ul class="roadmap-drawer__resources">
                  <li v-for="res in activeNode.resources" :key="res.url">
                    <a
                      :href="resolveUrl(res.url)"
                      :target="isExternalUrl(res.url) ? '_blank' : undefined"
                      :rel="isExternalUrl(res.url) ? 'noopener noreferrer' : undefined"
                    >
                      <span class="roadmap-drawer__resource-tag">{{ resourceTypeLabel(res.type) }}</span>
                      <span class="roadmap-drawer__resource-label">{{ res.label }}</span>
                      <span class="roadmap-drawer__resource-arrow" aria-hidden="true">↗</span>
                    </a>
                  </li>
                </ul>
              </section>
            </div>

            <footer class="roadmap-drawer__foot">
              <button
                type="button"
                :disabled="!prevTrackableNode"
                @click="prevTrackableNode && selectNodeById(prevTrackableNode.id)"
              >
                ← 上一项
              </button>
              <span class="roadmap-drawer__step">
                {{ activeNodeIndex + 1 }} / {{ orderedTrackableNodes.length }}
              </span>
              <button
                type="button"
                :disabled="!nextTrackableNode"
                @click="nextTrackableNode && selectNodeById(nextTrackableNode.id)"
              >
                下一项 →
              </button>
            </footer>
          </aside>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>
