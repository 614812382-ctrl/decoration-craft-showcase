<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getCraftById, getCategoryById } from '@/data/craftData'

const route = useRoute()
const router = useRouter()
const craft = computed(() => getCraftById(route.params.id as string))
const category = computed(() => craft.value ? getCategoryById(craft.value.categoryId) : undefined)

const activeTab = ref<'overview' | 'steps' | 'tips'>('overview')
const showImageViewer = ref(false)

function goBack() {
  router.back()
}

function viewImage() {
  showImageViewer.value = true
}
</script>

<template>
  <div class="detail-page" v-if="craft">
    <!-- Header -->
    <header class="page-header detail-header">
      <div class="header-bar">
        <button class="back-btn" @click="goBack">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
        <span class="header-badge" v-if="category">{{ category.name }}</span>
        <div class="header-placeholder" />
      </div>
    </header>

    <!-- Main Image -->
    <div class="main-image" @click="viewImage">
      <img :src="craft.image" :alt="craft.name" />
      <div class="image-badge">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
        </svg>
        <span>查看大图</span>
      </div>
    </div>

    <!-- Title Section -->
    <div class="title-section">
      <h1 class="craft-title">{{ craft.name }}</h1>
      <p class="craft-desc">{{ craft.description }}</p>
    </div>

    <!-- Tabs -->
    <div class="tab-bar">
      <button
        class="tab-btn"
        :class="{ active: activeTab === 'overview' }"
        @click="activeTab = 'overview'"
      >
        工艺亮点
      </button>
      <button
        class="tab-btn"
        :class="{ active: activeTab === 'steps' }"
        @click="activeTab = 'steps'"
      >
        施工步骤
      </button>
      <button
        class="tab-btn"
        :class="{ active: activeTab === 'tips' }"
        @click="activeTab = 'tips'"
      >
        注意事项
      </button>
    </div>

    <!-- Tab Content -->
    <div class="tab-content">
      <!-- Overview / Highlights -->
      <div v-if="activeTab === 'overview'" class="content-panel">
        <div class="highlights-grid">
          <div
            v-for="(h, i) in craft.highlights"
            :key="h.title"
            class="highlight-card"
            :style="{ animationDelay: `${i * 0.1}s` }"
          >
            <div class="highlight-num">0{{ i + 1 }}</div>
            <h3 class="highlight-title">{{ h.title }}</h3>
            <p class="highlight-desc">{{ h.desc }}</p>
          </div>
        </div>
      </div>

      <!-- Steps -->
      <div v-if="activeTab === 'steps'" class="content-panel">
        <div class="steps-timeline">
          <div
            v-for="(step, i) in craft.steps"
            :key="step.order"
            class="step-item"
            :style="{ animationDelay: `${i * 0.1}s` }"
          >
            <div class="step-marker">
              <span class="step-num">{{ step.order }}</span>
            </div>
            <div class="step-body">
              <h3 class="step-title">{{ step.title }}</h3>
              <p class="step-desc">{{ step.description }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Tips -->
      <div v-if="activeTab === 'tips'" class="content-panel">
        <div class="tips-list">
          <div
            v-for="(tip, i) in craft.tips"
            :key="i"
            class="tip-item"
            :style="{ animationDelay: `${i * 0.08}s` }"
          >
            <span class="tip-icon">💡</span>
            <p class="tip-text">{{ tip }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- CTA -->
    <div class="detail-cta">
      <button class="cta-btn cta-btn--primary" @click="router.push('/site')">
        <span>🏗️</span>
        <span>查看样板工地</span>
      </button>
      <button class="cta-btn cta-btn--secondary">
        <span>📞</span>
        <span>预约参观</span>
      </button>
    </div>

    <!-- Image Viewer Modal -->
    <div v-if="showImageViewer" class="image-modal" @click="showImageViewer = false">
      <img :src="craft.image" :alt="craft.name" />
      <button class="modal-close">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M18 6L6 18M6 6l12 12" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </button>
    </div>
  </div>

  <div v-else class="not-found">
    <p>工艺不存在</p>
    <button @click="goBack" class="back-link">返回</button>
  </div>
</template>

<style scoped lang="scss">
@use "@/assets/styles/variables.scss" as *;

.detail-page {
  min-height: 100vh;
  padding-bottom: 100px;
}

.detail-header {
  background: transparent;
  border-bottom: none;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 10;

  .header-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;

    .back-btn {
      background: rgba(0,0,0,0.4);
      border: none;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      color: #fff;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      backdrop-filter: blur(8px);
    }

    .header-badge {
      background: rgba(0,0,0,0.4);
      color: #fff;
      font-size: 12px;
      padding: 4px 12px;
      border-radius: 20px;
      backdrop-filter: blur(8px);
    }

    .header-placeholder {
      width: 36px;
    }
  }
}

.main-image {
  position: relative;
  width: 100%;
  height: 280px;
  overflow: hidden;
  cursor: pointer;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .image-badge {
    position: absolute;
    right: 12px;
    bottom: 12px;
    background: rgba(0,0,0,0.5);
    backdrop-filter: blur(8px);
    color: #fff;
    font-size: 12px;
    padding: 6px 12px;
    border-radius: 20px;
    display: flex;
    align-items: center;
    gap: 4px;
  }
}

.title-section {
  padding: 20px 16px 16px;
  background: $surface;

  .craft-title {
    font-size: 22px;
    font-weight: 700;
    color: $text-primary;
    margin-bottom: 8px;
  }

  .craft-desc {
    font-size: 14px;
    color: $text-secondary;
    line-height: 1.7;
  }
}

/* Tabs */
.tab-bar {
  display: flex;
  background: $surface;
  border-bottom: 1px solid $divider;
  padding: 0 16px;

  .tab-btn {
    flex: 1;
    background: none;
    border: none;
    padding: 14px 8px;
    font-size: 14px;
    color: $text-muted;
    cursor: pointer;
    position: relative;
    transition: color 0.2s ease;

    &.active {
      color: $primary;
      font-weight: 600;

      &::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 20%;
        right: 20%;
        height: 3px;
        background: $primary;
        border-radius: 3px 3px 0 0;
      }
    }
  }
}

.tab-content {
  padding: 16px;
}

.content-panel {
  animation: fadeIn 0.3s ease;
}

/* Highlights */
.highlights-grid {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.highlight-card {
  background: $surface;
  border-radius: $radius-lg;
  padding: 18px 16px;
  box-shadow: $shadow-sm;
  border-left: 3px solid $primary;
  animation: slideUp 0.4s ease forwards;
  opacity: 0;

  .highlight-num {
    font-size: 12px;
    font-weight: 700;
    color: $primary;
    margin-bottom: 6px;
  }

  .highlight-title {
    font-size: 16px;
    font-weight: 600;
    color: $text-primary;
    margin-bottom: 6px;
  }

  .highlight-desc {
    font-size: 13px;
    color: $text-secondary;
    line-height: 1.6;
  }
}

/* Steps Timeline */
.steps-timeline {
  position: relative;
  padding-left: 32px;

  &::before {
    content: '';
    position: absolute;
    left: 15px;
    top: 8px;
    bottom: 24px;
    width: 2px;
    background: linear-gradient(to bottom, $primary, rgba($primary, 0.2));
  }
}

.step-item {
  position: relative;
  padding-bottom: 24px;
  animation: slideUp 0.4s ease forwards;
  opacity: 0;

  .step-marker {
    position: absolute;
    left: -32px;
    top: 0;
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;

    .step-num {
      width: 28px;
      height: 28px;
      background: $primary;
      color: #fff;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 13px;
      font-weight: 700;
      border: 3px solid $surface;
      box-shadow: $shadow-sm;
    }
  }

  .step-body {
    background: $surface;
    border-radius: $radius-lg;
    padding: 14px 16px;
    box-shadow: $shadow-sm;

    .step-title {
      font-size: 15px;
      font-weight: 600;
      color: $text-primary;
      margin-bottom: 6px;
    }

    .step-desc {
      font-size: 13px;
      color: $text-secondary;
      line-height: 1.6;
    }
  }

  &:last-child {
    padding-bottom: 0;

    .step-body {
      margin-bottom: 0;
    }
  }
}

/* Tips */
.tips-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.tip-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  background: $surface;
  border-radius: $radius-lg;
  padding: 14px 16px;
  box-shadow: $shadow-sm;
  animation: slideUp 0.4s ease forwards;
  opacity: 0;

  .tip-icon {
    font-size: 18px;
    flex-shrink: 0;
  }

  .tip-text {
    font-size: 14px;
    color: $text-primary;
    line-height: 1.6;
  }
}

/* CTA */
.detail-cta {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 430px;
  padding: 12px 16px calc(12px + env(safe-area-inset-bottom));
  background: $surface;
  border-top: 1px solid $divider;
  display: flex;
  gap: 12px;
  z-index: 100;

  .cta-btn {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 12px;
    border-radius: $radius-md;
    font-size: 14px;
    font-weight: 600;
    border: none;
    cursor: pointer;
    transition: opacity 0.2s ease;

    &:active {
      opacity: 0.8;
    }

    &--primary {
      background: $primary;
      color: #fff;
    }

    &--secondary {
      background: $bg;
      color: $text-primary;
      border: 1px solid $border;
    }
  }
}

/* Image Modal */
.image-modal {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.95);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;

  img {
    max-width: 100%;
    max-height: 80vh;
    object-fit: contain;
  }

  .modal-close {
    position: absolute;
    top: 20px;
    right: 20px;
    background: rgba(255,255,255,0.2);
    border: none;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }
}

.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  gap: 16px;

  p { color: $text-muted; font-size: 15px; }

  .back-link {
    background: $primary;
    color: #fff;
    border: none;
    padding: 10px 24px;
    border-radius: $radius-md;
    font-size: 14px;
    cursor: pointer;
  }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
