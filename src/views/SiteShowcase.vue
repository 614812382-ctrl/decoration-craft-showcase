<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// 样板工地数据（占位，等用户拿到演进图后替换）
interface SiteStage {
  id: string
  name: string
  date: string
  dayFromStart: number
  images: { space: string; url: string }[]
}

interface SiteProject {
  id: string
  name: string
  type: string
  area: string
  style: string
  totalDays: number
  currentDay: number
  cover: string
  stages: SiteStage[]
}

const projects = ref<SiteProject[]>([
  {
    id: 'site-001',
    name: '龙湖天街 · 三居室',
    type: '三室两厅',
    area: '128㎡',
    style: '现代简约',
    totalDays: 60,
    currentDay: 35,
    cover: '/images/放线.png',
    stages: [
      {
        id: 'stage-1',
        name: '拆除交底',
        date: '2026-05-01',
        dayFromStart: 1,
        images: [
          { space: '客厅', url: '/images/放线.png' },
        ],
      },
      {
        id: 'stage-2',
        name: '水电隐蔽',
        date: '2026-05-08',
        dayFromStart: 8,
        images: [
          { space: '客厅', url: '/images/水电走顶.png' },
        ],
      },
      {
        id: 'stage-3',
        name: '防水闭水',
        date: '2026-05-18',
        dayFromStart: 18,
        images: [
          { space: '卫生间', url: '/images/防水封面.png' },
        ],
      },
      {
        id: 'stage-4',
        name: '泥瓦完工',
        date: '2026-05-28',
        dayFromStart: 28,
        images: [
          { space: '厨房', url: '/images/铺贴封面.png' },
        ],
      },
      {
        id: 'stage-5',
        name: '木油基底',
        date: '2026-06-08',
        dayFromStart: 39,
        images: [
          { space: '客厅', url: '/images/吊顶封面.png' },
        ],
      },
      {
        id: 'stage-6',
        name: '竣工交付',
        date: '预计 2026-06-30',
        dayFromStart: 60,
        images: [],
      },
    ],
  },
])

const activeProject = ref(projects.value[0])
const activeSpace = ref('客厅')
const activeStageIndex = ref(0)

const spaces = ref(['客厅', '主卧', '厨房', '卫生间'])

function getStageImage(stage: SiteStage) {
  const img = stage.images.find(i => i.space === activeSpace.value)
  return img?.url || '/images/放线.png'
}

function setActiveStage(index: number) {
  activeStageIndex.value = index
}
</script>

<template>
  <div class="site-page">
    <!-- Header -->
    <header class="page-header">
      <h1 class="title">样板工地</h1>
      <p class="subtitle">同一空间，见证家的蜕变</p>
    </header>

    <!-- Project Card -->
    <div class="project-card">
      <div class="project-cover">
        <img :src="activeProject.cover" :alt="activeProject.name" />
        <div class="project-mask">
          <h2>{{ activeProject.name }}</h2>
          <div class="project-tags">
            <span class="tag tag--primary">{{ activeProject.type }}</span>
            <span class="tag tag--secondary">{{ activeProject.area }}</span>
            <span class="tag">{{ activeProject.style }}</span>
          </div>
        </div>
      </div>

      <!-- Progress Bar -->
      <div class="progress-section">
        <div class="progress-header">
          <span class="progress-label">整体进度</span>
          <span class="progress-value">{{ Math.round(activeProject.currentDay / activeProject.totalDays * 100) }}%</span>
        </div>
        <div class="progress-bar">
          <div
            class="progress-fill"
            :style="{ width: `${activeProject.currentDay / activeProject.totalDays * 100}%` }"
          />
        </div>
        <div class="progress-days">
          <span>第 {{ activeProject.currentDay }} 天 / 共 {{ activeProject.totalDays }} 天</span>
        </div>
      </div>
    </div>

    <!-- Space Selector -->
    <div class="space-selector">
      <div class="section-label">选择空间</div>
      <div class="space-tabs">
        <button
          v-for="space in spaces"
          :key="space"
          class="space-tab"
          :class="{ active: activeSpace === space }"
          @click="activeSpace = space"
        >
          {{ space }}
        </button>
      </div>
    </div>

    <!-- Timeline -->
    <div class="timeline-section">
      <div class="section-label">时光轴</div>

      <!-- Current Stage Image -->
      <div class="stage-showcase">
        <div class="stage-image-wrapper">
          <img
            :src="getStageImage(activeProject.stages[activeStageIndex])"
            :alt="activeProject.stages[activeStageIndex].name"
          />
          <div class="stage-badge">
            <span class="stage-name">{{ activeProject.stages[activeStageIndex].name }}</span>
            <span class="stage-date">{{ activeProject.stages[activeStageIndex].date }}</span>
          </div>
        </div>

        <!-- Stage Info -->
        <div class="stage-info">
          <div class="info-row">
            <span class="info-label">验收节点</span>
            <span class="info-value">{{ activeProject.stages[activeStageIndex].name }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">施工天数</span>
            <span class="info-value">第 {{ activeProject.stages[activeStageIndex].dayFromStart }} 天</span>
          </div>
        </div>
      </div>

      <!-- Timeline Strip -->
      <div class="timeline-strip">
        <div
          v-for="(stage, index) in activeProject.stages"
          :key="stage.id"
          class="timeline-node"
          :class="{
            active: activeStageIndex === index,
            completed: index < activeStageIndex,
            pending: index > activeStageIndex,
          }"
          @click="setActiveStage(index)"
        >
          <div class="node-dot" />
          <div class="node-label">{{ stage.name }}</div>
        </div>
      </div>
    </div>

    <!-- Placeholder Notice -->
    <div class="placeholder-notice">
      <div class="notice-icon">📸</div>
      <h3>实景演变图即将呈现</h3>
      <p>当前展示为框架效果。同一空间的6大节点实景对比图正在拍摄整理中。</p>
      <div class="notice-tips">
        <div class="tip-row">
          <span class="tip-num">1</span>
          <span>每个空间固定拍摄点位</span>
        </div>
        <div class="tip-row">
          <span class="tip-num">2</span>
          <span>6大验收节点对比呈现</span>
        </div>
        <div class="tip-row">
          <span class="tip-num">3</span>
          <span>滑动切换直观感受变化</span>
        </div>
      </div>
    </div>

    <!-- CTA -->
    <div class="site-cta">
      <button class="cta-btn cta-btn--primary">
        <span>📞</span>
        <span>预约参观工地</span>
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use "@/assets/styles/variables.scss" as *;

.site-page {
  min-height: 100vh;
  padding-bottom: 100px;
}

/* Project Card */
.project-card {
  margin: 0 16px 16px;
  background: $surface;
  border-radius: $radius-lg;
  overflow: hidden;
  box-shadow: $shadow-sm;
}

.project-cover {
  position: relative;
  height: 180px;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .project-mask {
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.1) 60%);
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    padding: 16px;
    color: #fff;

    h2 {
      font-size: 20px;
      font-weight: 600;
      margin-bottom: 8px;
    }

    .project-tags {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
    }
  }
}

.progress-section {
  padding: 16px;

  .progress-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;

    .progress-label {
      font-size: 13px;
      color: $text-secondary;
    }

    .progress-value {
      font-size: 15px;
      font-weight: 700;
      color: $primary;
    }
  }

  .progress-bar {
    height: 6px;
    background: $divider;
    border-radius: 3px;
    overflow: hidden;

    .progress-fill {
      height: 100%;
      background: linear-gradient(to right, $primary, $primary-light);
      border-radius: 3px;
      transition: width 0.5s ease;
    }
  }

  .progress-days {
    margin-top: 8px;
    font-size: 12px;
    color: $text-muted;
    text-align: center;
  }
}

/* Space Selector */
.space-selector {
  padding: 0 16px 16px;

  .section-label {
    font-size: 14px;
    font-weight: 600;
    color: $text-primary;
    margin-bottom: 10px;
  }
}

.space-tabs {
  display: flex;
  gap: 8px;

  .space-tab {
    flex: 1;
    padding: 10px;
    border-radius: $radius-md;
    border: 1px solid $border;
    background: $surface;
    font-size: 14px;
    color: $text-secondary;
    cursor: pointer;
    transition: all 0.2s ease;

    &.active {
      background: $primary;
      color: #fff;
      border-color: $primary;
    }

    &:active {
      opacity: 0.8;
    }
  }
}

/* Timeline Section */
.timeline-section {
  padding: 0 16px;

  .section-label {
    font-size: 14px;
    font-weight: 600;
    color: $text-primary;
    margin-bottom: 12px;
  }
}

.stage-showcase {
  background: $surface;
  border-radius: $radius-lg;
  overflow: hidden;
  box-shadow: $shadow-sm;
  margin-bottom: 16px;
}

.stage-image-wrapper {
  position: relative;
  height: 240px;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .stage-badge {
    position: absolute;
    left: 12px;
    bottom: 12px;
    background: rgba(0,0,0,0.6);
    backdrop-filter: blur(8px);
    color: #fff;
    padding: 8px 14px;
    border-radius: $radius-md;

    .stage-name {
      font-size: 15px;
      font-weight: 600;
      display: block;
    }

    .stage-date {
      font-size: 12px;
      color: rgba(255,255,255,0.7);
      margin-top: 2px;
      display: block;
    }
  }
}

.stage-info {
  padding: 14px 16px;
  display: flex;
  gap: 20px;

  .info-row {
    display: flex;
    flex-direction: column;
    gap: 2px;

    .info-label {
      font-size: 12px;
      color: $text-muted;
    }

    .info-value {
      font-size: 14px;
      font-weight: 600;
      color: $text-primary;
    }
  }
}

/* Timeline Strip */
.timeline-strip {
  display: flex;
  justify-content: space-between;
  position: relative;
  padding: 20px 0;

  &::before {
    content: '';
    position: absolute;
    top: 27px;
    left: 10px;
    right: 10px;
    height: 2px;
    background: $divider;
  }
}

.timeline-node {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  position: relative;
  z-index: 1;

  .node-dot {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    border: 2px solid $border;
    background: $surface;
    transition: all 0.2s ease;
  }

  .node-label {
    font-size: 11px;
    color: $text-muted;
    text-align: center;
    max-width: 50px;
    line-height: 1.2;
    transition: color 0.2s ease;
  }

  &.active {
    .node-dot {
      background: $primary;
      border-color: $primary;
      box-shadow: 0 0 0 4px rgba($primary, 0.2);
    }

    .node-label {
      color: $primary;
      font-weight: 600;
    }
  }

  &.completed {
    .node-dot {
      background: $success;
      border-color: $success;
    }
  }

  &:active {
    opacity: 0.7;
  }
}

/* Placeholder Notice */
.placeholder-notice {
  margin: 24px 16px;
  background: linear-gradient(135deg, rgba($primary, 0.06) 0%, rgba($secondary, 0.04) 100%);
  border: 1px dashed rgba($primary, 0.2);
  border-radius: $radius-lg;
  padding: 24px 16px;
  text-align: center;

  .notice-icon {
    font-size: 40px;
    margin-bottom: 12px;
  }

  h3 {
    font-size: 16px;
    font-weight: 600;
    color: $text-primary;
    margin-bottom: 8px;
  }

  p {
    font-size: 13px;
    color: $text-secondary;
    margin-bottom: 16px;
    line-height: 1.6;
  }

  .notice-tips {
    display: flex;
    flex-direction: column;
    gap: 8px;
    text-align: left;

    .tip-row {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 13px;
      color: $text-secondary;

      .tip-num {
        width: 22px;
        height: 22px;
        background: rgba($primary, 0.1);
        color: $primary;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
        font-weight: 600;
        flex-shrink: 0;
      }
    }
  }
}

/* CTA */
.site-cta {
  padding: 0 16px;

  .cta-btn {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 14px;
    border-radius: $radius-md;
    font-size: 15px;
    font-weight: 600;
    border: none;
    cursor: pointer;

    &--primary {
      background: $primary;
      color: #fff;
    }

    &:active {
      opacity: 0.9;
    }
  }
}
</style>
