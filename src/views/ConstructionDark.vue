<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { craftCategories, type CraftCategory, type Craft } from '@/data/craftData'

const router = useRouter()
const activeCategoryIndex = ref(0)
const showDetail = ref(false)
const activeCraft = ref<Craft | null>(null)
const activeTab = ref<'highlights' | 'steps' | 'tips'>('highlights')

const categories = ref(craftCategories)
const activeCategory = computed(() => categories.value[activeCategoryIndex.value])

function goBack() {
  router.back()
}

function selectCategory(index: number) {
  activeCategoryIndex.value = index
  showDetail.value = false
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function openCraftDetail(craft: Craft) {
  activeCraft.value = craft
  activeTab.value = 'highlights'
  showDetail.value = true
  document.body.style.overflow = 'hidden'
}

function closeDetail() {
  showDetail.value = false
  activeCraft.value = null
  document.body.style.overflow = ''
}

// ===== Swipe to switch category =====
const touchStartX = ref(0)
const touchEndX = ref(0)
const swipeThreshold = 60

function onTouchStart(e: TouchEvent) {
  touchStartX.value = e.changedTouches[0].screenX
}

function onTouchEnd(e: TouchEvent) {
  touchEndX.value = e.changedTouches[0].screenX
  handleSwipe()
}

function handleSwipe() {
  const diff = touchStartX.value - touchEndX.value
  if (Math.abs(diff) < swipeThreshold) return

  if (diff > 0 && activeCategoryIndex.value < categories.value.length - 1) {
    // Swipe left → next
    selectCategory(activeCategoryIndex.value + 1)
  } else if (diff < 0 && activeCategoryIndex.value > 0) {
    // Swipe right → previous
    selectCategory(activeCategoryIndex.value - 1)
  }
}

watch(showDetail, (val) => {
  if (!val) document.body.style.overflow = ''
})
</script>

<template>
  <div class="construction-page" @touchstart="onTouchStart" @touchend="onTouchEnd">
    <!-- Top Navigation -->
    <header class="top-nav">
      <button class="back-btn" @click="goBack">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path d="M15 18l-6-6 6-6"/>
        </svg>
        <span>返回</span>
      </button>
      <h1 class="nav-title">了解施工管理</h1>
    </header>

    <!-- Category Tabs -->
    <nav class="category-tabs">
      <div class="tabs-scroll">
        <button
          v-for="(cat, index) in categories"
          :key="cat.id"
          class="tab-item"
          :class="{ active: activeCategoryIndex === index }"
          @click="selectCategory(index)"
        >
          <span class="tab-name">{{ cat.name }}</span>
        </button>
      </div>
    </nav>

    <!-- Category Hero -->
    <section class="category-hero">
      <div class="hero-image">
        <img :src="activeCategory.cover" :alt="activeCategory.name" />
        <div class="hero-gradient" />
      </div>
      <div class="hero-content">
        <div class="hero-eyebrow">
          <span class="eyebrow-num">0{{ activeCategoryIndex + 1 }}</span>
          <span class="eyebrow-divider" />
          <span class="eyebrow-label">{{ activeCategory.name }}</span>
        </div>
        <h2 class="hero-title">{{ activeCategory.slogan }}</h2>
        <p class="hero-desc">{{ activeCategory.description }}</p>
      </div>
    </section>

    <!-- Craft List -->
    <section class="crafts-section">
      <div class="section-header">
        <span class="section-eyebrow">CRAFT DETAILS</span>
        <h3 class="section-title">工艺亮点</h3>
      </div>

      <div class="crafts-grid">
        <div
          v-for="(craft, index) in activeCategory.crafts"
          :key="craft.id"
          class="craft-card"
          :style="{ animationDelay: `${index * 0.1}s` }"
          @click="openCraftDetail(craft)"
        >
          <div class="card-image">
            <img :src="craft.image" :alt="craft.name" loading="lazy" />
            <div class="card-overlay">
              <span class="view-text">查看详情</span>
            </div>
          </div>
          <div class="card-body">
            <h4 class="card-title">{{ craft.name }}</h4>
            <p class="card-desc">{{ craft.description }}</p>
            <div class="card-tags">
              <span
                v-for="h in craft.highlights.slice(0, 2)"
                :key="h.title"
                class="craft-tag"
              >
                {{ h.title }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Bottom Spacing -->
    <div class="page-footer">
      <p class="footer-brand">AURA SPACE · 龙湖智造家</p>
      <p class="footer-slogan">最懂生活的设计，是恰如其分的贴心</p>
    </div>

    <!-- Craft Detail Modal -->
    <transition name="slide-up">
      <div v-if="showDetail && activeCraft" class="detail-modal" @click.self="closeDetail">
        <div class="detail-sheet">
          <!-- Detail Header -->
          <div class="detail-header">
            <button class="detail-close" @click="closeDetail">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <path d="M18 6L6 18M6 6l12 12"/>
              </svg>
            </button>
          </div>

          <!-- Detail Image -->
          <div class="detail-image">
            <img :src="activeCraft.image" :alt="activeCraft.name" />
          </div>

          <!-- Detail Content -->
          <div class="detail-content">
            <div class="detail-eyebrow">
              <span class="detail-category">{{ activeCategory.name }}</span>
            </div>
            <h2 class="detail-title">{{ activeCraft.name }}</h2>
            <p class="detail-desc">{{ activeCraft.description }}</p>

            <!-- Tabs -->
            <div class="detail-tabs">
              <button
                class="detail-tab"
                :class="{ active: activeTab === 'highlights' }"
                @click="activeTab = 'highlights'"
              >
                工艺亮点
              </button>
              <button
                class="detail-tab"
                :class="{ active: activeTab === 'steps' }"
                @click="activeTab = 'steps'"
              >
                施工步骤
              </button>
              <button
                class="detail-tab"
                :class="{ active: activeTab === 'tips' }"
                @click="activeTab = 'tips'"
              >
                注意事项
              </button>
            </div>

            <!-- Tab Panels -->
            <div class="tab-panels">
              <!-- Highlights -->
              <div v-if="activeTab === 'highlights'" class="panel">
                <div
                  v-for="(h, i) in activeCraft.highlights"
                  :key="h.title"
                  class="highlight-item"
                  :style="{ animationDelay: `${i * 0.08}s` }"
                >
                  <div class="highlight-num">{{ String(i + 1).padStart(2, '0') }}</div>
                  <div class="highlight-body">
                    <h4 class="highlight-title">{{ h.title }}</h4>
                    <p class="highlight-desc">{{ h.desc }}</p>
                  </div>
                </div>
              </div>

              <!-- Steps -->
              <div v-if="activeTab === 'steps'" class="panel">
                <div class="steps-timeline">
                  <div
                    v-for="(step, i) in activeCraft.steps"
                    :key="step.order"
                    class="step-item"
                    :style="{ animationDelay: `${i * 0.08}s` }"
                  >
                    <div class="step-dot">{{ step.order }}</div>
                    <div class="step-line" v-if="i < activeCraft.steps.length - 1" />
                    <div class="step-body">
                      <h4 class="step-title">{{ step.title }}</h4>
                      <p class="step-desc">{{ step.description }}</p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Tips -->
              <div v-if="activeTab === 'tips'" class="panel">
                <div
                  v-for="(tip, i) in activeCraft.tips"
                  :key="i"
                  class="tip-item"
                  :style="{ animationDelay: `${i * 0.06}s` }"
                >
                  <span class="tip-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                      <circle cx="12" cy="12" r="10"/>
                      <path d="M12 16v-4M12 8h.01"/>
                    </svg>
                  </span>
                  <p class="tip-text">{{ tip }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<style scoped lang="scss">
/* ===== AURA SPACE Dark Theme ===== */
$bg-primary: #000000;
$bg-secondary: #0a0c0e;
$bg-card: #1a1d20;
$bg-card-hover: #121619;
$text-primary: #ffffff;
$text-secondary: #c8d5dc;
$text-muted: #73777a;
$accent: #c97b4a;
$accent-light: #e88a6a;
$border: rgba(255, 255, 255, 0.08);

.construction-page {
  min-height: 100vh;
  background: $bg-primary;
  color: $text-primary;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
}

/* ===== Top Navigation ===== */
.top-nav {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  background: rgba($bg-primary, 0.85);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid $border;

  .back-btn {
    display: flex;
    align-items: center;
    gap: 6px;
    background: none;
    border: none;
    color: $text-secondary;
    font-size: 14px;
    cursor: pointer;
    padding: 4px 0;
    transition: color 0.2s ease;

    &:hover { color: $text-primary; }
  }

  .nav-title {
    font-size: 16px;
    font-weight: 600;
    color: $text-primary;
    letter-spacing: 0.5px;
  }

  /* brand-mark removed */
}

/* ===== Category Tabs ===== */
.category-tabs {
  position: sticky;
  top: 49px;
  z-index: 99;
  background: rgba($bg-primary, 0.92);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid $border;

  .tabs-scroll {
    display: flex;
    justify-content: center;
    gap: 0;
    padding: 0 16px 1px;
    overflow-x: auto;
    scrollbar-width: none;

    &::-webkit-scrollbar { display: none; }
  }

  .tab-item {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0;
    padding: 10px 14px 8px;
    border-radius: 0;
    border: none;
    border-bottom: 2px solid transparent;
    background: transparent;
    color: $text-muted;
    font-size: 13px;
    cursor: pointer;
    transition: all 0.2s ease;
    white-space: nowrap;

    .tab-name {
      font-weight: 500;
      font-size: 13px;
    }

    &.active {
      color: $accent;
      border-bottom-color: $accent;
      background: rgba($accent, 0.06);
    }

    &:not(.active):hover {
      color: $text-secondary;
    }

    &:active {
      opacity: 0.7;
    }
  }
}

/* ===== Category Hero ===== */
.category-hero {
  position: relative;
  height: 30vh;
  min-height: 220px;
  max-height: 280px;
  overflow: hidden;

  .hero-image {
    position: absolute;
    inset: 0;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .hero-gradient {
      position: absolute;
      inset: 0;
      background: linear-gradient(
        to top,
        rgba(0, 0, 0, 0.85) 0%,
        rgba(0, 0, 0, 0.4) 40%,
        rgba(0, 0, 0, 0.15) 70%,
        rgba(0, 0, 0, 0.3) 100%
      );
    }
  }

  .hero-content {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 16px 20px 20px;

    .hero-eyebrow {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 8px;

      .eyebrow-num {
        font-size: 28px;
        font-weight: 200;
        color: $accent;
        letter-spacing: -1px;
        line-height: 1;
      }

      .eyebrow-divider {
        width: 24px;
        height: 1px;
        background: rgba($accent, 0.5);
      }

      .eyebrow-label {
        font-size: 12px;
        font-weight: 500;
        color: $accent;
        letter-spacing: 2px;
        text-transform: uppercase;
      }
    }

    .hero-title {
      font-size: 18px;
      font-weight: 600;
      color: $text-primary;
      line-height: 1.3;
      margin-bottom: 4px;
    }

    .hero-desc {
      font-size: 12px;
      color: $text-secondary;
      line-height: 1.5;
      max-width: 95%;
    }
  }
}

/* ===== Crafts Section ===== */
.crafts-section {
  padding: 16px 12px 24px;

  .section-header {
    margin-bottom: 12px;

    .section-eyebrow {
      display: block;
      font-size: 10px;
      font-weight: 600;
      color: $accent;
      letter-spacing: 2px;
      text-transform: uppercase;
      margin-bottom: 4px;
    }

    .section-title {
      font-size: 18px;
      font-weight: 600;
      color: $text-primary;
    }
  }

  .crafts-grid {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .craft-card {
    background: $bg-card;
    border-radius: 10px;
    overflow: hidden;
    border: 1px solid $border;
    transition: transform 0.25s ease, border-color 0.25s ease;
    animation: fadeSlideUp 0.5s ease forwards;
    opacity: 0;
    cursor: pointer;

    &:active {
      transform: scale(0.98);
    }

    &:hover {
      border-color: rgba($accent, 0.2);
    }

    .card-image {
      position: relative;
      height: 140px;
      overflow: hidden;

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.5s ease;
      }

      .card-overlay {
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.4);
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity 0.3s ease;

        .view-text {
          color: $text-primary;
          font-size: 13px;
          font-weight: 500;
          padding: 8px 20px;
          border: 1px solid rgba(255, 255, 255, 0.4);
          border-radius: 20px;
          backdrop-filter: blur(8px);
        }
      }

      &:hover {
        img { transform: scale(1.05); }
        .card-overlay { opacity: 1; }
      }
    }

    .card-body {
      padding: 10px 12px 12px;

      .card-title {
        font-size: 14px;
        font-weight: 600;
        color: $text-primary;
        margin-bottom: 4px;
      }

      .card-desc {
        font-size: 11px;
        color: $text-secondary;
        line-height: 1.5;
        margin-bottom: 6px;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }

      .card-tags {
        display: flex;
        gap: 4px;
        flex-wrap: wrap;

        .craft-tag {
          font-size: 10px;
          font-weight: 500;
          color: $accent;
          background: rgba($accent, 0.1);
          padding: 2px 6px;
          border-radius: 3px;
          border: 1px solid rgba($accent, 0.15);
        }
      }
    }
  }
}

/* ===== Page Footer ===== */
.page-footer {
  padding: 40px 16px 60px;
  text-align: center;
  border-top: 1px solid $border;

  .footer-brand {
    font-size: 12px;
    font-weight: 600;
    color: $text-muted;
    letter-spacing: 2px;
    margin-bottom: 8px;
  }

  .footer-slogan {
    font-size: 13px;
    color: $text-secondary;
  }
}

/* ===== Detail Modal ===== */
.detail-modal {
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.detail-sheet {
  width: 100%;
  max-width: 430px;
  max-height: 92vh;
  background: $bg-secondary;
  border-radius: 20px 20px 0 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  animation: slideUpSheet 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.detail-header {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 10;

  .detail-close {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.5);
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: $text-primary;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    backdrop-filter: blur(8px);
    transition: background 0.2s ease;

    &:hover { background: rgba(0, 0, 0, 0.7); }
  }
}

.detail-image {
  width: 100%;
  height: 240px;
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.detail-content {
  flex: 1;
  overflow-y: auto;
  padding: 20px 20px 32px;
  scrollbar-width: none;

  &::-webkit-scrollbar { display: none; }

  .detail-eyebrow {
    margin-bottom: 8px;

    .detail-category {
      font-size: 11px;
      font-weight: 600;
      color: $accent;
      letter-spacing: 2px;
      text-transform: uppercase;
    }
  }

  .detail-title {
    font-size: 22px;
    font-weight: 600;
    color: $text-primary;
    margin-bottom: 10px;
    line-height: 1.3;
  }

  .detail-desc {
    font-size: 14px;
    color: $text-secondary;
    line-height: 1.7;
    margin-bottom: 24px;
  }
}

/* Detail Tabs */
.detail-tabs {
  display: flex;
  gap: 4px;
  margin-bottom: 20px;
  border-bottom: 1px solid $border;
  padding-bottom: 1px;

  .detail-tab {
    flex: 1;
    background: none;
    border: none;
    padding: 12px 8px;
    font-size: 13px;
    color: $text-muted;
    cursor: pointer;
    position: relative;
    transition: color 0.2s ease;
    font-weight: 500;

    &.active {
      color: $accent;

      &::after {
        content: '';
        position: absolute;
        bottom: -1px;
        left: 15%;
        right: 15%;
        height: 2px;
        background: $accent;
        border-radius: 2px 2px 0 0;
      }
    }

    &:not(.active):hover {
      color: $text-secondary;
    }
  }
}

/* Tab Panels */
.tab-panels {
  .panel {
    animation: fadeIn 0.3s ease;
  }
}

/* Highlights Panel */
.highlight-item {
  display: flex;
  gap: 14px;
  padding: 16px 0;
  border-bottom: 1px solid $border;
  animation: fadeSlideUp 0.4s ease forwards;
  opacity: 0;

  &:last-child {
    border-bottom: none;
  }

  .highlight-num {
    font-size: 20px;
    font-weight: 200;
    color: $accent;
    line-height: 1;
    flex-shrink: 0;
    width: 28px;
    opacity: 0.7;
  }

  .highlight-body {
    flex: 1;

    .highlight-title {
      font-size: 15px;
      font-weight: 600;
      color: $text-primary;
      margin-bottom: 4px;
    }

    .highlight-desc {
      font-size: 13px;
      color: $text-secondary;
      line-height: 1.6;
    }
  }
}

/* Steps Timeline */
.steps-timeline {
  padding: 8px 0;

  .step-item {
    position: relative;
    padding-left: 36px;
    padding-bottom: 24px;
    animation: fadeSlideUp 0.4s ease forwards;
    opacity: 0;

    &:last-child {
      padding-bottom: 0;
    }

    .step-dot {
      position: absolute;
      left: 0;
      top: 2px;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: rgba($accent, 0.15);
      border: 1px solid rgba($accent, 0.3);
      color: $accent;
      font-size: 12px;
      font-weight: 600;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .step-line {
      position: absolute;
      left: 11px;
      top: 28px;
      width: 2px;
      height: calc(100% - 4px);
      background: linear-gradient(to bottom, rgba($accent, 0.3), transparent);
    }

    .step-body {
      .step-title {
        font-size: 15px;
        font-weight: 600;
        color: $text-primary;
        margin-bottom: 4px;
      }

      .step-desc {
        font-size: 13px;
        color: $text-secondary;
        line-height: 1.6;
      }
    }
  }
}

/* Tips Panel */
.tip-item {
  display: flex;
  gap: 10px;
  padding: 12px 0;
  animation: fadeSlideUp 0.4s ease forwards;
  opacity: 0;

  .tip-icon {
    flex-shrink: 0;
    width: 20px;
    height: 20px;
    margin-top: 1px;
    color: $accent;
  }

  .tip-text {
    font-size: 14px;
    color: $text-secondary;
    line-height: 1.6;
  }
}

/* ===== Animations ===== */
@keyframes fadeSlideUp {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUpSheet {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}

/* Vue Transitions */
.slide-up-enter-active,
.slide-up-leave-active {
  transition: opacity 0.3s ease;
}

.slide-up-enter-from,
.slide-up-leave-to {
  opacity: 0;
}
</style>
