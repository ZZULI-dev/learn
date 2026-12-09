<script setup lang="ts">
import { ref } from 'vue'
import { withBase } from 'vitepress'
import VPNav from 'vitepress/dist/client/theme-default/components/VPNav.vue'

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

const quickStartCards = [
  {
    step: '01',
    title: '了解 ZZULI.dev',
    description: '由校友共同维护的 0 → 1 计算机学习文档，克制、直白、不灌水。',
    link: '/getting-started/introduction',
  },
  {
    step: '02',
    title: '认识开发方向',
    description: '前端、后端、AI、游戏、嵌入式、网安……一页看懂各方向的门槛与现状。',
    link: '/getting-started/developer-basics',
  },
  {
    step: '03',
    title: 'Computer Science 基础',
    description: '跨越岗位的通用地基：编程、数据结构、操作系统、网络与数据库。',
    link: '/getting-started/computer-science',
  },
  {
    step: '04',
    title: '如何使用这份指南',
    description: '选一条主线、勾选进度、持续做小项目，比囤积资料更有效。',
    link: '/getting-started/how-to-use',
  },
]

const roadmapCatalog = [
  {
    title: '开发方向',
    subtitle: '结合兴趣与现实岗位选择主线',
    items: [
      { label: 'Frontend', desc: 'Web / 跨端界面工程', link: '/directions/frontend' },
      { label: 'Backend', desc: '服务端架构与数据系统', link: '/directions/backend' },
      { label: 'Full Stack', desc: '端到端独立交付产品', link: '/directions/full-stack' },
      { label: 'DevOps', desc: '容器、云原生与自动化运维', link: '/directions/devops' },
      { label: 'Game Developer', desc: '引擎、图形与玩法逻辑', link: '/directions/game-developer' },
      { label: 'Embedded', desc: 'MCU、RTOS 与软硬结合', link: '/directions/embedded' },
      { label: 'Cyber Security', desc: 'Web / 二进制安全与攻防', link: '/directions/cyber-security' },
    ],
  },
  {
    title: 'AI & Data',
    subtitle: '大模型工程、智能体与数据驱动',
    items: [
      { label: 'AI Engineer', desc: 'LLM 应用、RAG 与评测', link: '/ai-data/ai-engineer' },
      { label: 'AI Agents', desc: '工具调用、MCP 与多智能体', link: '/ai-data/ai-agents' },
      { label: 'Data Science', desc: '统计建模、机器学习与分析', link: '/ai-data/data-science' },
    ],
  },
  {
    title: '编程语言',
    subtitle: '按方向选一门主语言深挖，再按需扩展',
    items: [
      { label: 'Python', desc: 'AI、脚本与数据首选', link: '/languages/python' },
      { label: 'JavaScript', desc: 'Web 世界的通用语言', link: '/languages/javascript' },
      { label: 'TypeScript', desc: '现代前端与全栈标配', link: '/languages/typescript' },
      { label: 'Java', desc: '国内后端校招大盘主力', link: '/languages/java' },
      { label: 'C', desc: '理解内存与系统的钥匙', link: '/languages/c' },
      { label: 'C++', desc: '高性能、游戏与基础软件', link: '/languages/cpp' },
      { label: 'Go', desc: '云原生与高并发后端利器', link: '/languages/go' },
      { label: 'Rust', desc: '内存安全与现代系统编程', link: '/languages/rust' },
    ],
  },
  {
    title: '核心技能',
    subtitle: '不挑方向，学完立刻提效的通用武器库',
    items: [
      { label: 'Git & GitHub', desc: '版本控制与开源协作', link: '/core-skills/git-github' },
      { label: 'Linux', desc: '服务器与开发环境基石', link: '/core-skills/linux' },
      { label: 'SQL', desc: '关系建模与高效查询', link: '/core-skills/sql' },
      { label: 'HTTP', desc: 'Web 通信与 API 协议', link: '/core-skills/http' },
      { label: 'Docker', desc: '容器化构建与环境一致', link: '/core-skills/docker' },
      { label: 'Bash', desc: '命令行自动化与脚本', link: '/core-skills/bash' },
      { label: 'HTML & CSS', desc: '语义结构与现代布局', link: '/core-skills/html-css' },
    ],
  },
  {
    title: '求职与精选资料',
    subtitle: '从刷题、简历、实习到经过筛选的学习资源',
    items: [
      { label: '简历怎么写', desc: '突出项目价值而非堆砌技术词', link: '/career/resume' },
      { label: '面试准备', desc: '项目深挖、八股原理与复盘', link: '/career/interview' },
      { label: '实习与校招', desc: '时间线、市场趋势与投递策略', link: '/career/internship' },
      { label: '刷题指南', desc: '按题型建立算法思维框架', link: '/career/leetcode' },
      { label: '书籍推荐', desc: '经典必读而非无尽书单', link: '/resources/books' },
      { label: '网站与课程', desc: '国内外高口碑公开课与文档', link: '/resources/websites' },
      { label: '工具清单', desc: '趁手的开发环境与学生福利', link: '/resources/tools' },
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
          <span class="zz-home-status">
            <span class="zz-home-status__dot" aria-hidden="true" />
            开源持续维护 · 26 条互动路线图
          </span>
          <h1 id="home-title">从 0 到 1 的 <br /> CS 学习指南</h1>
          <p class="zz-hero-summary">
            一份面向学生的开发学习路线图：明确方向，打好基础，学好开发如此简单。-- The Gift for beginners
          </p>
          <div class="zz-hero-actions">
            <a class="zz-primary-action" :href="withBase('/getting-started/introduction')">开始探索</a>
            <a class="zz-secondary-action" href="#roadmap-catalog">浏览全部路线</a>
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

      <section class="zz-home-section zz-quickstart" aria-labelledby="quickstart-title">
        <div class="zz-home-container">
          <header class="zz-section-head">
            <h2 id="quickstart-title">第一次来？按这四步起步</h2>
            <p>不必一次看完所有内容，先搞清方向，再选定一条主线边学边做。</p>
          </header>

          <div class="zz-quickstart-grid">
            <a
              v-for="card in quickStartCards"
              :key="card.link"
              class="zz-quickstart-card"
              :href="withBase(card.link)"
            >
              <span class="zz-quickstart-step">{{ card.step }}</span>
              <h3>{{ card.title }}</h3>
              <p>{{ card.description }}</p>
            </a>
          </div>
        </div>
      </section>

      <section id="roadmap-catalog" class="zz-home-section zz-catalog" aria-labelledby="catalog-title">
        <div class="zz-home-container">
          <header class="zz-section-head">
            <h2 id="catalog-title">完整学习地图</h2>
            <p>每条路线都配有可点击勾选的互动图谱，学习进度自动保存在你的浏览器本地。</p>
          </header>

          <div class="zz-catalog-groups">
            <div v-for="group in roadmapCatalog" :key="group.title" class="zz-catalog-group">
              <div class="zz-catalog-group__head">
                <h3>{{ group.title }}</h3>
                <span>{{ group.subtitle }}</span>
              </div>
              <div class="zz-catalog-grid">
                <a
                  v-for="item in group.items"
                  :key="item.link"
                  class="zz-catalog-item"
                  :href="withBase(item.link)"
                >
                  <span class="zz-catalog-item__title">{{ item.label }}</span>
                  <span class="zz-catalog-item__desc">{{ item.desc }}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="zz-home-footer">
      <div class="zz-home-container zz-home-footer__inner">
        <p class="zz-home-footer__brand">
          <strong>ZZULI.dev</strong> · 内容采用 CC BY-SA 4.0，代码采用 MIT 开源
        </p>
        <nav class="zz-home-footer__links" aria-label="底部导航">
          <a href="https://zzuli.dev" target="_blank" rel="noreferrer">校友社区</a>
          <a :href="withBase('/roadmap-editor')">路线图编辑器</a>
          <a :href="withBase('/contributing/guide')">参与贡献</a>
          <a :href="withBase('/more')">加入社区</a>
          <a href="https://github.com/ZZULI-dev" target="_blank" rel="noreferrer">GitHub Org</a>
        </nav>
      </div>
    </footer>
  </div>
</template>
