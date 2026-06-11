<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getCategoryById } from '@/data/craftData'

const route = useRoute()
const router = useRouter()
const category = computed(() => getCategoryById(route.params.id as string))

function goBack() {
  router.back()
}

function goToCraft(id: string) {
  router.push(`/craft/${id}`)
}
</script>

<template>
  <div class="category-page" v-if="category">
    <!-- Header -->
    <header class="page-header">
      <div class="header-bar">
        <button class="back-btn" @click="goBack">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
        <h1 class="header-title">{{ category.name }}</h1>
        <div class="header-placeholder" />
      </div>
    </header>

    <!-- Category Hero -->
    <div class="category-hero">
      <img :src="category.cover" :alt="category.name" />
      <div class="hero-mask">
        <span class="hero-icon">{{ category.icon }}</span>
        <h2>{{ category.name }}</h2>
        <p class="hero-slogan">{{ category.slogan }}</p>
        <p class="hero-desc">{{ category.description }}</p>
      </div>
    </div>

    <!-- Craft List -->
    <div class="craft-list">
      <div
        v-for="(craft, index) in category.crafts"
        :key="craft.id"
        class="craft-item"
        :style="{ animationDelay: `${index * 0.08}s` }"
        @click="goToCraft(craft.id)"
      >
        <div class="item-image">
          <img :src="craft.image" :alt="craft.name" loading="lazy" />
        </div>
        <div class="item-info">
          <h3 class="item-name">{{ craft.name }}</h3>
          <p class="item-desc">{{ craft.description }}</p>
          <div class="item-highlights">
            <span
              v-for="h in craft.highlights.slice(0, 2)"
              :key="h.title"
              class="tag tag--primary"
            >
              {{ h.title }}
            </span>
          </div>
        </div>
        <div class="item-arrow">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M9 18l6-6-6-6" stroke="#C89B5E" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </div>
      </div>
    </div>
  </div>

  <!-- Not Found -->
  <div v-else class="not-found">
    <p>分类不存在</p>
    <button @click="goBack" class="back-link">返回首页</button>
  </div>
</template>

<style scoped lang="scss">
@use "@/assets/styles/variables.scss" as *;

.category-page {
  min-height: 100vh;
  padding-bottom: 20px;
}

.header-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;

  .back-btn {
    background: none;
    border: none;
    padding: 4px;
    color: $text-primary;
    cursor: pointer;
    display: flex;
    align-items: center;
  }

  .header-title {
    font-size: 17px;
    font-weight: 600;
    color: $text-primary;
  }

  .header-placeholder {
    width: 32px;
  }
}

.category-hero {
  position: relative;
  height: 200px;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .hero-mask {
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.1) 60%);
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    padding: 20px;
    color: #fff;

    .hero-icon {
      font-size: 36px;
      margin-bottom: 8px;
    }

    h2 {
      font-size: 22px;
      font-weight: 600;
      margin-bottom: 4px;
    }

    .hero-slogan {
      font-size: 14px;
      font-weight: 600;
      color: $primary-light;
      margin-bottom: 4px;
    }

    .hero-desc {
      font-size: 13px;
      color: rgba(255,255,255,0.8);
    }
  }
}

.craft-list {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.craft-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px;
  background: $surface;
  border-radius: $radius-lg;
  box-shadow: $shadow-sm;
  animation: slideUp 0.4s ease forwards;
  opacity: 0;
  transition: transform 0.2s ease;

  &:active {
    transform: scale(0.98);
  }

  .item-image {
    width: 88px;
    height: 88px;
    border-radius: $radius-md;
    overflow: hidden;
    flex-shrink: 0;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .item-info {
    flex: 1;
    min-width: 0;

    .item-name {
      font-size: 15px;
      font-weight: 600;
      color: $text-primary;
      margin-bottom: 4px;
    }

    .item-desc {
      font-size: 12px;
      color: $text-secondary;
      line-height: 1.5;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      margin-bottom: 8px;
    }

    .item-highlights {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
    }
  }

  .item-arrow {
    flex-shrink: 0;
    color: $primary;
  }
}

.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  gap: 16px;

  p {
    color: $text-muted;
    font-size: 15px;
  }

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

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
